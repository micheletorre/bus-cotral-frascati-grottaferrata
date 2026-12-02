import {
  OFFICIAL_FRASCATI_TO_GROTTAFERRATA,
  OFFICIAL_GROTTAFERRATA_TO_FRASCATI,
  type ScheduledTrip,
} from './officialSchedule';
import { STOPS, type BusDeparture, type StopId } from '../types/buses';

export type DayScheduleType = 'feriale' | 'sabato' | 'festivo';

export function getTodayDayType(date = new Date()): DayScheduleType {
  const day = date.getDay();
  if (day === 0) return 'festivo';
  if (day === 6) return 'sabato';
  return 'feriale';
}

export function getOfficialScheduleForRoute(
  from: StopId,
  to: StopId,
  dayType: DayScheduleType
): ScheduledTrip[] {
  const list =
    from === 'frascati' && to === 'grottaferrata'
      ? OFFICIAL_FRASCATI_TO_GROTTAFERRATA
      : OFFICIAL_GROTTAFERRATA_TO_FRASCATI;

  return list.filter((trip) => trip[dayType]);
}

export function buildFallbackSchedule(from: StopId, to: StopId): BusDeparture[] {
  const now = new Date();
  const todayType = getTodayDayType(now);
  const entries = getOfficialScheduleForRoute(from, to, todayType);
  const originPalina = STOPS[from].palinaCode;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  return entries
    .map((entry, idx): BusDeparture => {
      const [h, m] = entry.dep.split(':').map(Number);
      const entryMinutes = h * 60 + m;
      const target = new Date(now);
      if (entryMinutes < nowMinutes - 60) {
        target.setDate(target.getDate() + 1);
      }
      target.setHours(h, m, 0, 0);

      return {
        id: `fallback-${from}-${to}-${idx}`,
        rideId: '',
        busNumber: null,
        destination: entry.dest,
        destinationCode: null,
        scheduledTime: entry.dep,
        estimatedTime: null,
        delayMinutes: null,
        arrivalTime: entry.arr,
        arrivalIsEstimated: false,
        departureEpochMs: target.getTime(),
        status: 'scheduled',
        liveStatusText: 'Orario ufficiale GTFS · verifica live su Cotral',
        crowding: null,
        accessible: false,
        isLive: false,
        isDirectRoute: true,
        originPalina,
      };
    })
    .filter((b) => b.departureEpochMs >= now.getTime() - 5 * 60_000)
    .sort((a, b) => a.departureEpochMs - b.departureEpochMs)
    .slice(0, 12);
}
