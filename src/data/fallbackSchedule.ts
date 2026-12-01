import { STOPS, type BusDeparture, type StopId } from '../types/buses';

interface FallbackEntry {
  time: string;
  destination: string;
  destinationCode: string;
}

const FRASCATI_TO_GROTTAFERRATA: FallbackEntry[] = [
  { time: '06:25', destination: 'ALBANO | Piazza Mazzini', destinationCode: 'f3598' },
  { time: '07:05', destination: 'VELLETRI | Stazione FS', destinationCode: 'f2818' },
  { time: '07:40', destination: 'ALBANO | Piazza Mazzini', destinationCode: 'f3598' },
  { time: '08:20', destination: 'VELLETRI | Stazione FS', destinationCode: 'f2818' },
  { time: '09:10', destination: 'ALBANO | Piazza Mazzini', destinationCode: 'f3598' },
  { time: '10:05', destination: 'VELLETRI | Stazione FS', destinationCode: 'f2818' },
  { time: '11:15', destination: 'ALBANO | Piazza Mazzini', destinationCode: 'f3598' },
  { time: '12:25', destination: 'VELLETRI | Stazione FS', destinationCode: 'f2818' },
  { time: '13:30', destination: 'ALBANO | Piazza Mazzini', destinationCode: 'f3598' },
  { time: '14:15', destination: 'VELLETRI | Stazione FS', destinationCode: 'f2818' },
  { time: '15:10', destination: 'ALBANO | Piazza Mazzini', destinationCode: 'f3598' },
  { time: '16:15', destination: 'VELLETRI | Stazione FS', destinationCode: 'f2818' },
  { time: '17:20', destination: 'ALBANO | Piazza Mazzini', destinationCode: 'f3598' },
  { time: '18:25', destination: 'ALBANO | Piazza Mazzini', destinationCode: 'f3598' },
  { time: '18:55', destination: 'VELLETRI | Stazione FS', destinationCode: 'f2818' },
  { time: '19:20', destination: 'VELLETRI | Stazione FS', destinationCode: 'f2818' },
  { time: '19:40', destination: 'VELLETRI | Stazione FS', destinationCode: 'f2818' },
  { time: '20:30', destination: 'ALBANO | Piazza Mazzini', destinationCode: 'f3598' },
];

const GROTTAFERRATA_TO_FRASCATI: FallbackEntry[] = [
  { time: '06:40', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '07:20', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '08:05', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '08:50', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '09:40', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '10:45', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '11:50', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '12:55', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '13:55', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '14:45', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '15:45', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '16:50', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '17:50', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '18:37', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '18:42', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '19:07', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '19:37', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
  { time: '20:20', destination: 'FRASCATI | Piazza Marconi', destinationCode: 'f12858' },
];

function addMinutes(hhmm: string, delta: number): string {
  const [h, m] = hhmm.split(':').map(Number);
  const total = (h * 60 + m + delta) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

export function buildFallbackSchedule(from: StopId, to: StopId): BusDeparture[] {
  const entries =
    from === 'frascati' && to === 'grottaferrata'
      ? FRASCATI_TO_GROTTAFERRATA
      : GROTTAFERRATA_TO_FRASCATI;

  const originPalina = STOPS[from].palinaCode;
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  return entries
    .map((entry, idx): BusDeparture => {
      const [h, m] = entry.time.split(':').map(Number);
      const entryMinutes = h * 60 + m;
      const target = new Date(now);
      if (entryMinutes < nowMinutes - 60) {
        target.setDate(target.getDate() + 1);
      }
      target.setHours(h, m, 0, 0);

      return {
        id: `fallback-${from}-${to}-${idx}`,
        busNumber: null,
        destination: entry.destination,
        destinationCode: entry.destinationCode,
        scheduledTime: entry.time,
        estimatedTime: null,
        delayMinutes: null,
        arrivalTime: addMinutes(entry.time, 13),
        arrivalIsEstimated: true,
        departureEpochMs: target.getTime(),
        status: 'scheduled',
        liveStatusText: 'Orario indicativo offline · verifica su Cotral Live',
        crowding: null,
        accessible: false,
        isLive: false,
        isDirectRoute: true,
        originPalina,
      };
    })
    .filter((b) => b.departureEpochMs >= now.getTime() - 5 * 60_000)
    .sort((a, b) => a.departureEpochMs - b.departureEpochMs)
    .slice(0, 10);
}
