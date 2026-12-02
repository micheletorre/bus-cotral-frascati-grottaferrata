import { buildFallbackSchedule } from '../data/fallbackSchedule';
import {
  STOPS,
  type BusesResponse,
  type RideTimelineResponse,
  type StopId,
} from '../types/buses';

const CACHE_PREFIX = 'cotral_fg_cache_v1_';
const MAX_CACHE_AGE_MS = 30 * 60 * 1000;

function getCacheKey(from: StopId, to: StopId): string {
  return `${CACHE_PREFIX}${from}_${to}`;
}

export function getMinutesUntilDeparture(departureEpochMs: number, nowMs: number): number {
  return Math.round((departureEpochMs - nowMs) / 60_000);
}

export async function loadBuses(from: StopId, to: StopId): Promise<BusesResponse> {
  const key = getCacheKey(from, to);

  try {
    const res = await fetch(
      `/api/buses?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
      { cache: 'no-store' }
    );
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const payload = (await res.json()) as BusesResponse;
    try {
      localStorage.setItem(key, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
    return payload;
  } catch {
    // Try localStorage cache first
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const cached = JSON.parse(raw) as BusesResponse;
        const ageMs = Date.now() - new Date(cached.fetchedAt).getTime();
        if (Number.isFinite(ageMs) && ageMs <= MAX_CACHE_AGE_MS) {
          return {
            ...cached,
            source: 'cache',
            notice:
              'Connessione live non disponibile: mostrati gli ultimi dati salvati in cache.',
          };
        }
      }
    } catch {
      // Ignore parse errors
    }

    // Fallback offline schedule
    return {
      source: 'fallback',
      from,
      to,
      originPalina: STOPS[from].palinaCode,
      cotralUrl: STOPS[from].cotralUrl,
      fetchedAt: new Date().toISOString(),
      buses: buildFallbackSchedule(from, to),
      notice:
        'Dati live Cotral non raggiungibili. Mostrati orari ufficiali offline: usa il link diretto Cotral per conferma.',
    };
  }
}

export async function loadRideTimeline(
  rideId: string,
  isLive: boolean
): Promise<RideTimelineResponse> {
  const res = await fetch(
    `/api/ride?id=${encodeURIComponent(rideId)}&isLive=${isLive ? 'true' : 'false'}`,
    { cache: 'no-store' }
  );
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return (await res.json()) as RideTimelineResponse;
}
