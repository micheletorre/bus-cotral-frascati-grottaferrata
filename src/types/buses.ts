export type StopId = 'frascati' | 'grottaferrata';

export interface StopInfo {
  id: StopId;
  name: string;
  shortName: string;
  subtitle: string;
  palinaCode: string;
  cotralUrl: string;
}

export const STOPS: Record<StopId, StopInfo> = {
  frascati: {
    id: 'frascati',
    name: 'Frascati · Stazione FS (P.za Marconi)',
    shortName: 'Frascati FS',
    subtitle: 'Palina f12858 · P.za Marconi',
    palinaCode: 'f12858',
    cotralUrl:
      'https://cotralspa.it/bus-in-tempo-reale/?codicePalina=f12858&nomePalina=FRASCATI+%7C+Piazza+Marconi',
  },
  grottaferrata: {
    id: 'grottaferrata',
    name: 'Grottaferrata · Piazza Tulliano',
    shortName: 'P.za Tulliano',
    subtitle: 'Paline f12810 / f12845',
    palinaCode: 'f12845',
    cotralUrl:
      'https://cotralspa.it/bus-in-tempo-reale/?codicePalina=f12845&nomePalina=GROTTAFERRATA+%7C+Piazza+Tulliano',
  },
};

export type BusStatus = 'on-time' | 'delayed' | 'scheduled' | 'unknown';

export interface BusDeparture {
  id: string;
  rideId: string;
  busNumber: string | null;
  destination: string;
  destinationCode: string | null;
  scheduledTime: string;
  estimatedTime: string | null;
  delayMinutes: number | null;
  arrivalTime: string | null;
  arrivalIsEstimated: boolean;
  departureEpochMs: number;
  status: BusStatus;
  liveStatusText: string;
  crowding: string | null;
  accessible: boolean;
  isLive: boolean;
  isDirectRoute: boolean;
  originPalina: string;
}

export interface RideStop {
  name: string;
  palinaCode: string | null;
  scheduledTime: string;
  statusText: string;
  passed: boolean;
}

export interface RideTimelineResponse {
  rideId: string;
  busNumber: string | null;
  routeLabel: string;
  lastPassedStop: RideStop | null;
  nextStop: RideStop | null;
  stops: RideStop[];
}

export interface BusesResponse {
  source: 'live' | 'cache' | 'fallback';
  from: StopId;
  to: StopId;
  originPalina: string;
  cotralUrl: string;
  fetchedAt: string;
  buses: BusDeparture[];
  notice?: string;
}
