import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Accessibility,
  ArrowLeftRight,
  Bus,
  CalendarClock,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  MapPin,
  Navigation,
  Radio,
  RefreshCw,
  Users,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import {
  getOfficialScheduleForRoute,
  getTodayDayType,
  type DayScheduleType,
} from './data/fallbackSchedule';
import {
  getMinutesUntilDeparture,
  loadBuses,
  loadRideTimeline,
} from './services/busesService';
import {
  STOPS,
  type BusDeparture,
  type BusesResponse,
  type RideTimelineResponse,
  type StopId,
} from './types/buses';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type ViewTab = 'live' | 'schedule';

const ROUTE_STORAGE_KEY = 'cotral_fg_route_v1';

function formatCountdown(minutes: number): string {
  if (minutes <= 0) return 'In arrivo';
  if (minutes === 1) return 'Tra 1 min';
  if (minutes < 60) return `Tra ${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `Tra ${h}h` : `Tra ${h}h ${m}m`;
}

function getStatusClass(status: BusDeparture['status']): string {
  if (status === 'delayed') return 'chip delayed';
  if (status === 'on-time') return 'chip on-time';
  if (status === 'scheduled') return 'chip scheduled';
  return 'chip';
}

function getStatusLabel(bus: BusDeparture): string {
  if (bus.status === 'on-time') {
    return bus.estimatedTime && bus.estimatedTime !== bus.scheduledTime
      ? `Previsto ${bus.estimatedTime}`
      : 'In orario';
  }
  if (bus.status === 'delayed') {
    const delayStr =
      bus.delayMinutes && bus.delayMinutes > 0 ? `+${bus.delayMinutes} min` : 'Ritardo';
    return bus.estimatedTime ? `${bus.estimatedTime} (${delayStr})` : delayStr;
  }
  return 'Programmato';
}

function loadInitialRoute(): { from: StopId; to: StopId } {
  try {
    const raw = localStorage.getItem(ROUTE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { from?: StopId; to?: StopId };
      if (parsed.from === 'grottaferrata' && parsed.to === 'frascati') {
        return { from: 'grottaferrata', to: 'frascati' };
      }
    }
  } catch {
    // Ignore storage errors
  }
  return { from: 'frascati', to: 'grottaferrata' };
}

export function App() {
  const [route, setRoute] = useState<{ from: StopId; to: StopId }>(loadInitialRoute);
  const [activeTab, setActiveTab] = useState<ViewTab>('live');
  const [dayType, setDayType] = useState<DayScheduleType>(() => getTodayDayType());
  const [hourFilter, setHourFilter] = useState<string>('ALL');

  const [data, setData] = useState<BusesResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [directOnly, setDirectOnly] = useState<boolean>(true);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  const [selectedBus, setSelectedBus] = useState<BusDeparture | null>(null);
  const [timeline, setTimeline] = useState<RideTimelineResponse | null>(null);
  const [timelineLoading, setTimelineLoading] = useState<boolean>(false);
  const [timelineError, setTimelineError] = useState<string | null>(null);

  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const fetchData = useCallback(async (from: StopId, to: StopId) => {
    setLoading(true);
    const result = await loadBuses(from, to);
    setData(result);
    setNowMs(Date.now());
    setLoading(false);
  }, []);

  useEffect(() => {
    localStorage.setItem(ROUTE_STORAGE_KEY, JSON.stringify(route));
    setSelectedBus(null);
    void fetchData(route.from, route.to);
  }, [route, fetchData]);

  useEffect(() => {
    const tickId = window.setInterval(() => setNowMs(Date.now()), 20_000);
    const refreshId = window.setInterval(() => {
      void fetchData(route.from, route.to);
    }, 45_000);

    return () => {
      window.clearInterval(tickId);
      window.clearInterval(refreshId);
    };
  }, [route, fetchData]);

  useEffect(() => {
    if (!selectedBus || !selectedBus.rideId) {
      setTimeline(null);
      setTimelineLoading(false);
      setTimelineError(null);
      return;
    }

    let cancelled = false;
    setTimeline(null);
    setTimelineLoading(true);
    setTimelineError(null);

    loadRideTimeline(selectedBus.rideId, selectedBus.isLive)
      .then((res) => {
        if (!cancelled) {
          setTimeline(res);
          setTimelineLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setTimelineError('Timeline fermate non disponibile per questa corsa.');
          setTimelineLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedBus]);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall);
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const handleSwap = () => {
    setRoute((prev) => ({ from: prev.to, to: prev.from }));
  };

  const filteredBuses = useMemo(() => {
    if (!data?.buses) return [];
    return directOnly ? data.buses.filter((b) => b.isDirectRoute) : data.buses;
  }, [data, directOnly]);

  const scheduleTrips = useMemo(
    () => getOfficialScheduleForRoute(route.from, route.to, dayType),
    [route.from, route.to, dayType]
  );

  const availableHours = useMemo(() => {
    const hours = new Set<string>();
    for (const trip of scheduleTrips) {
      hours.add(trip.dep.slice(0, 2));
    }
    return [...hours].sort();
  }, [scheduleTrips]);

  const filteredScheduleTrips = useMemo(() => {
    if (hourFilter === 'ALL') return scheduleTrips;
    return scheduleTrips.filter((t) => t.dep.startsWith(`${hourFilter}:`));
  }, [scheduleTrips, hourFilter]);

  const currentHHMM = useMemo(() => {
    const d = new Date(nowMs);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }, [nowMs]);

  const nextBus = filteredBuses[0] ?? null;
  const upcomingBuses = filteredBuses.slice(1);

  const fromStop = STOPS[route.from];
  const toStop = STOPS[route.to];
  const activeCotralUrl = data?.cotralUrl ?? fromStop.cotralUrl;

  const updatedLabel = useMemo(() => {
    if (!data?.fetchedAt) return '—';
    return new Date(data.fetchedAt).toLocaleTimeString('it-IT', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }, [data?.fetchedAt]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">
            <Bus size={20} />
          </div>
          <div>
            <h1>Cotral · Frascati ⇄ Grottaferrata</h1>
            <div className="brand-sub">
              {data?.source === 'live' ? (
                <span className="status-pill live">
                  <Wifi size={12} /> Live Cotral
                </span>
              ) : data?.source === 'cache' ? (
                <span className="status-pill cache">
                  <Clock size={12} /> Cache
                </span>
              ) : (
                <span className="status-pill fallback">
                  <WifiOff size={12} /> Offline
                </span>
              )}
              <span>Agg. {updatedLabel}</span>
            </div>
          </div>
        </div>

        <div className="topbar-actions">
          {installPrompt && (
            <button
              type="button"
              className="icon-btn accent"
              onClick={() => void handleInstall()}
              title="Installa app"
              aria-label="Installa app"
            >
              <Download size={18} />
            </button>
          )}
          <button
            type="button"
            className={`icon-btn ${loading ? 'spinning' : ''}`}
            onClick={() => void fetchData(route.from, route.to)}
            title="Aggiorna orari"
            aria-label="Aggiorna orari"
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </header>

      <section className="route-card" aria-label="Selezione tratta">
        <div className="route-stops">
          <div className="stop-box">
            <span className="stop-label">Partenza</span>
            <strong className="stop-name">{fromStop.name}</strong>
            <span className="stop-palina">
              Palina {route.from === 'frascati' ? 'f12858' : 'f12845'}
            </span>
          </div>

          <button
            type="button"
            className="swap-btn"
            onClick={handleSwap}
            title="Inverti direzione"
            aria-label="Inverti direzione"
          >
            <ArrowLeftRight size={18} />
          </button>

          <div className="stop-box">
            <span className="stop-label">Arrivo</span>
            <strong className="stop-name">{toStop.name}</strong>
            <span className="stop-palina">
              Palina {route.to === 'grottaferrata' ? 'f12810' : 'f12858'}
            </span>
          </div>
        </div>

        <div className="mode-tabs" role="tablist" aria-label="Modalità visualizzazione">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'live'}
            className={`mode-tab ${activeTab === 'live' ? 'active' : ''}`}
            onClick={() => setActiveTab('live')}
          >
            <Radio size={15} />
            <span>Live (2h)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'schedule'}
            className={`mode-tab ${activeTab === 'schedule' ? 'active' : ''}`}
            onClick={() => setActiveTab('schedule')}
          >
            <CalendarClock size={15} />
            <span>Programma orari</span>
          </button>
        </div>

        {activeTab === 'live' && (
          <div className="filter-row">
            <button
              type="button"
              className={`filter-pill ${directOnly ? 'active' : ''}`}
              onClick={() => setDirectOnly(true)}
            >
              Solo tratta diretta
            </button>
            <button
              type="button"
              className={`filter-pill ${!directOnly ? 'active' : ''}`}
              onClick={() => setDirectOnly(false)}
            >
              Tutte le corse dalla palina
            </button>
          </div>
        )}
      </section>

      {activeTab === 'live' ? (
        <>
          {data?.notice && (
            <div className="notice-banner" role="status">
              <span>{data.notice}</span>
              <a href={activeCotralUrl} target="_blank" rel="noopener noreferrer">
                Apri Cotral Live <ExternalLink size={13} />
              </a>
            </div>
          )}

          {loading && !data ? (
            <div className="loading-card">
              <RefreshCw size={22} className="spinning" />
              <span>Recupero orari Cotral in tempo reale…</span>
            </div>
          ) : nextBus ? (
            <>
              <section
                className="hero-card"
                onClick={() => setSelectedBus(nextBus)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedBus(nextBus);
                }}
              >
                <div className="hero-top">
                  <span className="hero-eyebrow">Prossimo bus · tocca per timeline</span>
                  <span className={getStatusClass(nextBus.status)}>
                    {getStatusLabel(nextBus)}
                  </span>
                </div>

                <div className="hero-main">
                  <div className="hero-times">
                    <span className="hero-dep">
                      {nextBus.estimatedTime ?? nextBus.scheduledTime}
                    </span>
                    {nextBus.estimatedTime &&
                      nextBus.estimatedTime !== nextBus.scheduledTime && (
                        <span className="hero-sched-strike">{nextBus.scheduledTime}</span>
                      )}
                    {nextBus.arrivalTime && (
                      <span className="hero-arr">
                        → {nextBus.arrivalTime}
                        {nextBus.arrivalIsEstimated ? ' (stima)' : ''}
                      </span>
                    )}
                  </div>
                  <div className="hero-countdown">
                    {formatCountdown(
                      getMinutesUntilDeparture(nextBus.departureEpochMs, nowMs)
                    )}
                  </div>
                </div>

                <div className="hero-meta">
                  <span className="bus-badge">
                    {nextBus.busNumber ? `Bus n. ${nextBus.busNumber}` : 'Corsa programmata'}
                  </span>
                  <span className="dest-text">Dir. {nextBus.destination}</span>
                </div>

                <div className="hero-badges">
                  {nextBus.crowding && (
                    <span className="mini-badge">
                      <Users size={12} /> {nextBus.crowding}
                    </span>
                  )}
                  {nextBus.accessible && (
                    <span className="mini-badge">
                      <Accessibility size={12} /> Accessibile
                    </span>
                  )}
                  <span className="mini-badge muted">
                    <MapPin size={12} /> Palina {nextBus.originPalina}
                  </span>
                </div>
              </section>

              {upcomingBuses.length > 0 && (
                <section className="list-section" aria-label="Prossime corse">
                  <h2 className="section-title">
                    Corse successive ({upcomingBuses.length})
                  </h2>
                  <div className="bus-list">
                    {upcomingBuses.map((bus) => {
                      const mins = getMinutesUntilDeparture(bus.departureEpochMs, nowMs);
                      return (
                        <button
                          key={bus.id}
                          type="button"
                          className="bus-row"
                          onClick={() => setSelectedBus(bus)}
                        >
                          <div className="row-time-col">
                            <span className="row-time">
                              {bus.estimatedTime ?? bus.scheduledTime}
                            </span>
                            {bus.arrivalTime && (
                              <span className="row-arr">arr. {bus.arrivalTime}</span>
                            )}
                          </div>

                          <div className="row-info-col">
                            <div className="row-top-line">
                              <span className="row-dest">{bus.destination}</span>
                              {bus.busNumber && (
                                <span className="bus-badge small">n. {bus.busNumber}</span>
                              )}
                            </div>
                            <div className="row-sub-line">
                              <span className={getStatusClass(bus.status)}>
                                {getStatusLabel(bus)}
                              </span>
                              <span className="row-countdown">{formatCountdown(mins)}</span>
                              {bus.crowding && (
                                <span className="row-crowd">· {bus.crowding}</span>
                              )}
                            </div>
                          </div>

                          <ChevronRight size={16} className="row-chevron" />
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          ) : (
            <div className="empty-card">
              <p>
                Nessuna corsa trovata nelle prossime 2 ore per la tratta selezionata.
              </p>
              {directOnly && (data?.buses.length ?? 0) > 0 && (
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setDirectOnly(false)}
                >
                  Mostra tutte le {data?.buses.length} corse dalla palina
                </button>
              )}
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setActiveTab('schedule')}
              >
                Vedi programma orari completo
              </button>
            </div>
          )}
        </>
      ) : (
        <section className="schedule-section" aria-label="Programma orari completo">
          <div className="day-pills">
            {(
              [
                { id: 'feriale', label: 'Lun–Ven' },
                { id: 'sabato', label: 'Sabato' },
                { id: 'festivo', label: 'Festivi' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter-pill ${dayType === item.id ? 'active' : ''}`}
                onClick={() => setDayType(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hour-strip" aria-label="Filtra per fascia oraria">
            <button
              type="button"
              className={`hour-chip ${hourFilter === 'ALL' ? 'active' : ''}`}
              onClick={() => setHourFilter('ALL')}
            >
              Tutte ({scheduleTrips.length})
            </button>
            {availableHours.map((hr) => (
              <button
                key={hr}
                type="button"
                className={`hour-chip ${hourFilter === hr ? 'active' : ''}`}
                onClick={() => setHourFilter(hr)}
              >
                {hr}:00
              </button>
            ))}
          </div>

          <div className="schedule-list">
            {filteredScheduleTrips.map((trip, idx) => {
              const isPast = dayType === getTodayDayType() && trip.dep < currentHHMM;
              return (
                <div
                  key={`${trip.dep}-${trip.arr}-${idx}`}
                  className={`schedule-row ${isPast ? 'past' : ''}`}
                >
                  <div className="sched-times">
                    <strong>{trip.dep}</strong>
                    <span className="sched-arrow">→</span>
                    <span className="sched-arr">{trip.arr}</span>
                  </div>
                  <span className="sched-dest">Dir. {trip.dest}</span>
                </div>
              );
            })}
          </div>
          <p className="schedule-footnote">
            Orari ufficiali da feed GTFS Cotral ({filteredScheduleTrips.length} corse). Per
            eventuali ritardi in tempo reale controlla la scheda Live.
          </p>
        </section>
      )}

      <footer className="app-footer">
        <a
          className="cotral-link"
          href={activeCotralUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={15} />
          <span>Apri Bus in tempo reale · Cotral</span>
        </a>
        <p className="footer-note">
          Fonte ufficiale: cotralspa.it · Frascati Stazione FS (P.za Marconi f12858) ⇄
          Grottaferrata P.za Tulliano (f12810 / f12845)
        </p>
      </footer>

      {selectedBus && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedBus(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Dettagli e timeline corsa bus"
        >
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="bus-badge">
                  {selectedBus.busNumber
                    ? `Bus n. ${selectedBus.busNumber}`
                    : 'Corsa programmata'}
                </span>
                <h3>{timeline?.routeLabel || selectedBus.destination}</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedBus(null)}
                aria-label="Chiudi dettagli"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-grid">
              <div className="modal-stat">
                <span className="stat-label">Partenza</span>
                <strong>
                  {selectedBus.estimatedTime ?? selectedBus.scheduledTime}
                  {selectedBus.estimatedTime &&
                  selectedBus.estimatedTime !== selectedBus.scheduledTime
                    ? ` (prog. ${selectedBus.scheduledTime})`
                    : ''}
                </strong>
              </div>
              <div className="modal-stat">
                <span className="stat-label">Arrivo stimato</span>
                <strong>
                  {selectedBus.arrivalTime
                    ? `${selectedBus.arrivalTime}${selectedBus.arrivalIsEstimated ? ' (stima)' : ''}`
                    : 'Non sulla tratta'}
                </strong>
              </div>
            </div>

            {timelineLoading ? (
              <div className="timeline-loading">
                <RefreshCw size={16} className="spinning" />
                <span>Caricamento posizione e timeline fermate…</span>
              </div>
            ) : timelineError ? (
              <p className="modal-status-text">{timelineError}</p>
            ) : timeline ? (
              <>
                {timeline.lastPassedStop ? (
                  <div className="last-seen-box">
                    <div className="last-seen-title">
                      <Navigation size={14} />
                      <span>Ultimo passaggio rilevato</span>
                    </div>
                    <strong>{timeline.lastPassedStop.name}</strong>
                    <span className="last-seen-sub">
                      {timeline.lastPassedStop.statusText}
                      {timeline.nextStop
                        ? ` · Prossima: ${timeline.nextStop.name}`
                        : ''}
                    </span>
                  </div>
                ) : (
                  <div className="last-seen-box pending">
                    <div className="last-seen-title">
                      <Clock size={14} />
                      <span>Corsa non ancora partita o rilevamento in attesa</span>
                    </div>
                  </div>
                )}

                <div className="timeline-scroll">
                  {timeline.stops.map((stop, idx) => {
                    const isLastPassed =
                      timeline.lastPassedStop?.palinaCode === stop.palinaCode &&
                      timeline.lastPassedStop?.scheduledTime === stop.scheduledTime &&
                      stop.passed;
                    const isTargetStop =
                      stop.palinaCode === 'f12858' ||
                      stop.palinaCode === 'f12810' ||
                      stop.palinaCode === 'f12845';

                    return (
                      <div
                        key={`${stop.name}-${idx}`}
                        className={`tl-item ${stop.passed ? 'passed' : 'upcoming'} ${
                          isLastPassed ? 'current' : ''
                        }`}
                      >
                        <div className="tl-track">
                          <span className="tl-dot" />
                          {idx < timeline.stops.length - 1 && <span className="tl-line" />}
                        </div>
                        <div className="tl-body">
                          <div className="tl-top">
                            <span
                              className={`tl-name ${isTargetStop ? 'highlight' : ''}`}
                            >
                              {stop.name}
                            </span>
                            <span className="tl-sched">{stop.scheduledTime}</span>
                          </div>
                          <span className="tl-status">{stop.statusText}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <p className="modal-status-text">
                Stato Cotral: <strong>{selectedBus.liveStatusText}</strong>
              </p>
            )}

            <a
              className="primary-link-btn full"
              href={activeCotralUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apri palina {selectedBus.originPalina} su Cotral Live{' '}
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
