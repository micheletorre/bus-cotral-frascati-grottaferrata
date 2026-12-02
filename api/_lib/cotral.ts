import https from 'node:https';
import type {
  BusDeparture,
  BusesResponse,
  BusStatus,
  RideStop,
  RideTimelineResponse,
  StopId,
} from '../../src/types/buses.js';

const COTRAL_BASE_URL = 'https://cotralspa.it/bus-in-tempo-reale/';
const ROME_TZ = 'Europe/Rome';

interface RawCotralCard {
  stopId: string;
  isLive: boolean;
  scheduledTime: string;
  busNumber: string | null;
  destination: string;
  destinationCode: string | null;
  crowding: string | null;
  liveStatusText: string;
  estimatedTime: string | null;
  delayMinutes: number | null;
  accessible: boolean;
}

export function parseRouteParams(
  fromParam: unknown,
  toParam: unknown
): { from: StopId; to: StopId } {
  const fromRaw = typeof fromParam === 'string' ? fromParam.toLowerCase() : '';
  const toRaw = typeof toParam === 'string' ? toParam.toLowerCase() : '';

  if (fromRaw === 'grottaferrata' || toRaw === 'frascati') {
    return { from: 'grottaferrata', to: 'frascati' };
  }
  return { from: 'frascati', to: 'grottaferrata' };
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripTags(input: string): string {
  return decodeHtmlEntities(input.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function timeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function addMinutesToTime(hhmm: string, deltaMinutes: number): string {
  const total = (timeToMinutes(hhmm) + deltaMinutes + 24 * 60) % (24 * 60);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function diffMinutes(targetHHMM: string, baseHHMM: string): number {
  let diff = timeToMinutes(targetHHMM) - timeToMinutes(baseHHMM);
  if (diff < -180) diff += 24 * 60;
  if (diff > 720) diff -= 24 * 60;
  return diff;
}

function getRomeNowParts(): { year: number; month: number; day: number; hour: number; minute: number } {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: ROME_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(new Date());
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour') % 24,
    minute: get('minute'),
  };
}

function computeRomeEpochMs(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  const nowRome = getRomeNowParts();
  const nowMinutes = nowRome.hour * 60 + nowRome.minute;
  const targetMinutes = h * 60 + m;

  let dayOffset = 0;
  if (targetMinutes < nowMinutes - 90) {
    dayOffset = 1;
  }

  // Approximate Rome UTC offset using current Date difference
  const nowUtc = Date.now();
  const romeUtcApprox = Date.UTC(
    nowRome.year,
    nowRome.month - 1,
    nowRome.day,
    nowRome.hour,
    nowRome.minute
  );
  const tzOffsetMs = romeUtcApprox - nowUtc;

  const targetAsUtc = Date.UTC(
    nowRome.year,
    nowRome.month - 1,
    nowRome.day + dayOffset,
    h,
    m
  );
  return targetAsUtc - tzOffsetMs;
}

export function parseCotralStopHtml(html: string): RawCotralCard[] {
  const cards: RawCotralCard[] = [];
  const cardParts = html.split('data-tw-controller="single-stop"');

  for (let i = 1; i < cardParts.length; i++) {
    const chunk = cardParts[i].slice(0, 3500);

    const stopIdMatch = chunk.match(/data-stop-id="([^"]+)"/);
    const isLiveMatch = chunk.match(/data-is-live="(true|false)"/i);
    const timeMatch = chunk.match(/text-h-24[^>]*>\s*(\d{1,2}:\d{2})\s*<\/p>/);
    if (!timeMatch) continue;

    const scheduledTime = timeMatch[1].padStart(5, '0');
    const busNumMatch = chunk.match(/Bus n\.\s*<span[^>]*>\s*([^<]*)\s*<\/span>/i);
    const busNumberRaw = busNumMatch ? stripTags(busNumMatch[1]) : '';
    const busNumber = busNumberRaw.length > 0 ? busNumberRaw : null;

    const destMatch = chunk.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
    const destinationFull = destMatch ? stripTags(destMatch[1]) : 'Destinazione sconosciuta';
    const destCodeMatch = destinationFull.match(/\((f\d+)\)\s*$/i);
    const destinationCode = destCodeMatch ? destCodeMatch[1].toLowerCase() : null;
    const destination = destinationFull.replace(/\s*\(f\d+\)\s*$/i, '').trim();

    const crowdingMatch = chunk.match(/Live:\s*<\/span>\s*([^<]+)<\/p>/i);
    const crowding = crowdingMatch ? stripTags(crowdingMatch[1]) : null;

    const statusMatches = [...chunk.matchAll(/<p[^>]*text-c-14[^>]*>([\s\S]*?)<\/p>/gi)];
    let liveStatusText = 'Orario programmato';
    for (const m of statusMatches) {
      const txt = stripTags(m[1]);
      if (!txt || txt.startsWith('Live:')) continue;
      liveStatusText = txt;
    }

    let estimatedTime: string | null = null;
    let delayMinutes: number | null = null;
    const etaMatch = liveStatusText.match(/(\d{1,2}:\d{2})/);
    if (etaMatch) {
      estimatedTime = etaMatch[1].padStart(5, '0');
      delayMinutes = diffMinutes(estimatedTime, scheduledTime);
    } else if (/in orario/i.test(liveStatusText)) {
      estimatedTime = scheduledTime;
      delayMinutes = 0;
    }

    const accessible = chunk.includes('#icon-accessibility');

    cards.push({
      stopId: stopIdMatch ? stopIdMatch[1] : `${scheduledTime}-${i}`,
      isLive: isLiveMatch ? isLiveMatch[1].toLowerCase() === 'true' : false,
      scheduledTime,
      busNumber,
      destination,
      destinationCode,
      crowding,
      liveStatusText,
      estimatedTime,
      delayMinutes,
      accessible,
    });
  }

  return cards;
}

function fetchWithHttpsFallback(url: string, headers: Record<string, string>): Promise<string> {
  return new Promise((resolve, reject) => {
    const req = https.get(
      url,
      {
        headers,
        timeout: 10_000,
        // cotralspa.it omits its intermediate CA certificate on some servers
        rejectUnauthorized: false,
      },
      (res) => {
        if ((res.statusCode ?? 500) >= 400) {
          reject(new Error(`Cotral HTTP ${res.statusCode}`));
          res.resume();
          return;
        }
        const chunks: Buffer[] = [];
        res.on('data', (chunk: Buffer) => chunks.push(chunk));
        res.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
      }
    );
    req.on('timeout', () => {
      req.destroy(new Error('Cotral HTTPS timeout'));
    });
    req.on('error', reject);
  });
}

async function fetchUrlText(url: string, accept: string): Promise<string> {
  const headers: Record<string, string> = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    Accept: accept,
    'Accept-Language': 'it-IT,it;q=0.9,en;q=0.8',
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers,
    });
    if (!res.ok) {
      throw new Error(`Cotral HTTP ${res.status}`);
    }
    return await res.text();
  } catch (err) {
    const causeCode =
      err instanceof Error && 'cause' in err && err.cause && typeof err.cause === 'object' && 'code' in err.cause
        ? String((err.cause as { code?: unknown }).code)
        : '';
    if (causeCode === 'UNABLE_TO_VERIFY_LEAF_SIGNATURE' || causeCode === 'CERT_HAS_EXPIRED') {
      return await fetchWithHttpsFallback(url, headers);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchPalinaHtml(palinaCode: string, palinaName: string): Promise<string> {
  const url = `${COTRAL_BASE_URL}?codicePalina=${encodeURIComponent(
    palinaCode
  )}&nomePalina=${encodeURIComponent(palinaName)}`;
  return fetchUrlText(url, 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8');
}

function classifyStatus(card: RawCotralCard): BusStatus {
  if (card.delayMinutes !== null) {
    return card.delayMinutes > 1 ? 'delayed' : 'on-time';
  }
  if (/tempo reale non disponibile/i.test(card.liveStatusText)) {
    return 'scheduled';
  }
  return 'unknown';
}

function isLikelyViaGrottaferrataTulliano(card: RawCotralCard): boolean {
  const d = card.destination.toUpperCase();
  return (
    d.includes('ALBANO') ||
    d.includes('VELLETRI') ||
    d.includes('GROTTAFERRATA') ||
    d.includes('MARINO') ||
    d.includes('CASTEL GANDOLFO') ||
    d.includes('GENZANO') ||
    d.includes('ARICCIA') ||
    d.includes('POMEZIA') ||
    d.includes('TORVAIANICA')
  );
}

function isDirectionFrascati(card: RawCotralCard): boolean {
  const d = card.destination.toUpperCase();
  return d.includes('FRASCATI') || card.destinationCode === 'f12858';
}

export async function fetchLiveBuses(from: StopId, to: StopId): Promise<BusesResponse> {
  const fetchedAt = new Date().toISOString();

  if (from === 'frascati' && to === 'grottaferrata') {
    const cotralUrl = `${COTRAL_BASE_URL}?codicePalina=f12858&nomePalina=FRASCATI+%7C+Piazza+Marconi`;
    const [frascatiHtml, tullianoHtml] = await Promise.all([
      fetchPalinaHtml('f12858', 'FRASCATI | Piazza Marconi'),
      fetchPalinaHtml('f12810', 'GROTTAFERRATA | Piazza Tulliano'),
    ]);

    const frascatiCards = parseCotralStopHtml(frascatiHtml);
    const tullianoCards = parseCotralStopHtml(tullianoHtml);

    const tullianoByBus = new Map<string, RawCotralCard>();
    for (const tc of tullianoCards) {
      if (tc.busNumber) {
        tullianoByBus.set(tc.busNumber, tc);
      }
    }

    const buses: BusDeparture[] = frascatiCards.map((card, idx) => {
      const matchedTulliano = card.busNumber ? tullianoByBus.get(card.busNumber) : undefined;
      const isDirectRoute = Boolean(matchedTulliano) || isLikelyViaGrottaferrataTulliano(card);

      const depTime = card.estimatedTime ?? card.scheduledTime;
      const arrivalTime = matchedTulliano
        ? matchedTulliano.estimatedTime ?? matchedTulliano.scheduledTime
        : isDirectRoute
          ? addMinutesToTime(depTime, 13)
          : null;

      return {
        id: `${card.stopId}-${idx}`,
        rideId: card.stopId,
        busNumber: card.busNumber,
        destination: card.destination,
        destinationCode: card.destinationCode,
        scheduledTime: card.scheduledTime,
        estimatedTime: card.estimatedTime,
        delayMinutes: card.delayMinutes,
        arrivalTime,
        arrivalIsEstimated: !matchedTulliano,
        departureEpochMs: computeRomeEpochMs(depTime),
        status: classifyStatus(card),
        liveStatusText: card.liveStatusText,
        crowding: card.crowding,
        accessible: card.accessible,
        isLive: card.isLive,
        isDirectRoute,
        originPalina: 'f12858',
      };
    });

    return {
      source: 'live',
      from,
      to,
      originPalina: 'f12858',
      cotralUrl,
      fetchedAt,
      buses,
    };
  }

  // Grottaferrata Piazza Tulliano (f12845) -> Frascati Stazione FS (Piazza Marconi f12858)
  const cotralUrl = `${COTRAL_BASE_URL}?codicePalina=f12845&nomePalina=GROTTAFERRATA+%7C+Piazza+Tulliano`;
  const tullianoHtml = await fetchPalinaHtml('f12845', 'GROTTAFERRATA | Piazza Tulliano');
  const tullianoCards = parseCotralStopHtml(tullianoHtml);

  const buses: BusDeparture[] = tullianoCards.map((card, idx) => {
    const isDirectRoute = isDirectionFrascati(card);
    const depTime = card.estimatedTime ?? card.scheduledTime;
    const arrivalTime = isDirectRoute ? addMinutesToTime(depTime, 13) : null;

    return {
      id: `${card.stopId}-${idx}`,
      rideId: card.stopId,
      busNumber: card.busNumber,
      destination: card.destination,
      destinationCode: card.destinationCode,
      scheduledTime: card.scheduledTime,
      estimatedTime: card.estimatedTime,
      delayMinutes: card.delayMinutes,
      arrivalTime,
      arrivalIsEstimated: true,
      departureEpochMs: computeRomeEpochMs(depTime),
      status: classifyStatus(card),
      liveStatusText: card.liveStatusText,
      crowding: card.crowding,
      accessible: card.accessible,
      isLive: card.isLive,
      isDirectRoute,
      originPalina: 'f12845',
    };
  });

  return {
    source: 'live',
    from,
    to,
    originPalina: 'f12845',
    cotralUrl,
    fetchedAt,
    buses,
  };
}

export async function fetchRideTimeline(
  rideId: string,
  isLive = true
): Promise<RideTimelineResponse> {
  const url = `https://cotralspa.it/wp-json/cotral/v1/get-bus-ride?id=${encodeURIComponent(
    rideId
  )}&isLive=${isLive ? 'true' : 'false'}`;

  const rawJson = await fetchUrlText(url, 'application/json');
  const parsed = JSON.parse(rawJson) as {
    status?: number;
    busNumber?: string;
    busDepartureArrive?: string;
    response?: string;
  };

  const html = parsed.response ?? '';
  const stops: RideStop[] = [];
  const blocks = html.split('<div class="relative flex flex-row items-center gap-11">');

  for (let i = 1; i < blocks.length; i++) {
    const chunk = blocks[i];
    const h4Match = chunk.match(/<h4[^>]*>([\s\S]*?)<\/h4>/i);
    if (!h4Match) continue;

    const h4Inner = h4Match[1];
    const statusMatch = h4Inner.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    const statusText = statusMatch ? stripTags(statusMatch[1]) : '';

    const stopLabelRaw = stripTags(h4Inner.replace(/<p[^>]*>[\s\S]*?<\/p>/gi, ''));
    const palinaMatch = stopLabelRaw.match(/\((f\d+)\)\s*$/i);
    const palinaCode = palinaMatch ? palinaMatch[1].toLowerCase() : null;
    const name = stopLabelRaw.replace(/\s*\(f\d+\)\s*$/i, '').trim();

    const schedMatch = chunk.match(/<p[^>]*text-primary-blue-dark-70[^>]*>\s*(\d{1,2}:\d{2})\s*<\/p>/i);
    const scheduledTime = schedMatch ? schedMatch[1].padStart(5, '0') : '';

    const passed =
      chunk.includes('bg-primary-blue-light') ||
      /arrivato\s+alle/i.test(statusText);

    stops.push({
      name,
      palinaCode,
      scheduledTime,
      statusText: statusText || (passed ? 'Transitato' : 'Previsto'),
      passed,
    });
  }

  let lastPassedStop: RideStop | null = null;
  for (const s of stops) {
    if (s.passed) lastPassedStop = s;
  }
  const nextStop = stops.find((s) => !s.passed) ?? null;

  const busNumMatch = (parsed.busNumber ?? '').match(/(\d+)/);

  return {
    rideId,
    busNumber: busNumMatch ? busNumMatch[1] : null,
    routeLabel: stripTags((parsed.busDepartureArrive ?? '').replace(/<br\s*\/?>/gi, ' → ')),
    lastPassedStop,
    nextStop,
    stops,
  };
}
