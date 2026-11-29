import React, { useMemo, useState } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  Graticule,
  Line,
  Marker,
} from 'react-simple-maps';
import worldAtlas from 'world-atlas/countries-110m.json';
import breachesData from '../../data/breaches.json';
import { BreachRecord, BreachSeverity, BreachType } from '../../types';
import { Badge } from '../common/Badge';
import {
  AlertTriangle,
  Calendar,
  Cpu,
  ExternalLink,
  Radio,
  ShieldAlert,
  Target,
  X,
} from 'lucide-react';

const breaches = [...(breachesData as BreachRecord[])].sort((a, b) =>
  b.date.localeCompare(a.date)
);

const LAST_SYNC_TIMESTAMP = breaches[0]?.disclosedDate || breaches[0]?.date || '2026-11-29';

export const BreachMap: React.FC = () => {
  const [filterType, setFilterType] = useState<'all' | BreachType>('all');
  const [activeBreach, setActiveBreach] = useState<BreachRecord | null>(null);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  const visibleBreaches = useMemo(() => {
    if (filterType === 'all') return breaches;
    return breaches.filter((b) => b.breachType === filterType);
  }, [filterType]);

  const getMarkerColor = (type: BreachType) =>
    type === 'autonomous_escape' ? '#E11D48' : '#254EDB';

  const getSeverityRadius = (severity: BreachSeverity) => {
    if (severity === 'critical') return 7.5;
    if (severity === 'high') return 6;
    return 4.5;
  };

  const handleSelectBreach = (breach: BreachRecord) => {
    setActiveBreach(breach);
    setDrawerOpen(true);
  };

  return (
    <section
      aria-label="Global AI Alignment & Security Telemetry Picture"
      className="w-screen relative left-1/2 -translate-x-1/2 border-y border-border bg-[#080C16] overflow-hidden"
    >
      {/* Full-World Panoramic Container */}
      <div className="relative w-full min-h-[460px] lg:aspect-[21/9] max-h-[760px]">
        {/* Panoramic NaturalEarth1 Map */}
        <ComposableMap
          projection="geoNaturalEarth1"
          projectionConfig={{ scale: 185, center: [10, 10] }}
          className="w-full h-full block"
        >
          <Graticule stroke="#172033" strokeWidth={0.65} />

          <Geographies geography={worldAtlas as unknown as string}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  stroke="#2B3B58"
                  strokeWidth={0.75}
                  className="outline-none fill-[#141C2B] hover:fill-[#1D283D] transition-colors duration-150"
                />
              ))
            }
          </Geographies>

          {/* Containment Escape Arcs */}
          {visibleBreaches
            .filter((b) => b.originCoordinates)
            .map((b) => (
              <React.Fragment key={`${b.id}-arc`}>
                <Line
                  from={b.originCoordinates!}
                  to={b.coordinates}
                  stroke={getMarkerColor(b.breachType)}
                  strokeWidth={1.5}
                  strokeDasharray="4 3"
                  strokeLinecap="round"
                  strokeOpacity={0.75}
                />
                <Marker coordinates={b.originCoordinates!}>
                  <circle r={3} fill="#475569" stroke="#FFFFFF" strokeWidth={1} />
                </Marker>
              </React.Fragment>
            ))}

          {/* Automated Live Radar-Pulse Markers */}
          {visibleBreaches.map((breach) => {
            const color = getMarkerColor(breach.breachType);
            const r = getSeverityRadius(breach.severity);
            const isSelected = drawerOpen && activeBreach?.id === breach.id;

            return (
              <Marker
                key={breach.id}
                coordinates={breach.coordinates}
                onClick={() => handleSelectBreach(breach)}
              >
                <g className="cursor-pointer group">
                  {/* Radar pulse ring */}
                  <circle r={r * 2.2} fill={color} fillOpacity={0.18}>
                    <animate
                      attributeName="r"
                      from={r}
                      to={r * 3.1}
                      dur="2.4s"
                      begin="0s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      from="0.6"
                      to="0"
                      dur="2.4s"
                      begin="0s"
                      repeatCount="indefinite"
                    />
                  </circle>

                  {isSelected && (
                    <circle
                      r={r + 5}
                      fill="none"
                      stroke={color}
                      strokeWidth={1.5}
                    />
                  )}

                  <circle
                    r={r}
                    fill={color}
                    stroke="#FFFFFF"
                    strokeWidth={1.8}
                  />

                  <text
                    textAnchor="middle"
                    y={-(r + 7)}
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '10px',
                      fontWeight: 600,
                      fill: '#E2E8F0',
                    }}
                  >
                    {breach.city}
                  </text>
                </g>
              </Marker>
            );
          })}
        </ComposableMap>

        {/* Top-Left Telemetry HUD */}
        <div className="lg:absolute lg:top-5 lg:left-6 z-10 m-4 lg:m-0 max-w-sm bg-background-surface/90 backdrop-blur-md border border-border rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between gap-3 mb-2">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold text-ink-primary tracking-wider">
              <Radio className="w-3.5 h-3.5 text-[#E11D48] animate-pulse" />
              <span>LIVE AUTO-TRACKED INCIDENTS</span>
            </div>
            <span className="text-[10px] font-mono text-ink-muted">
              SYNC {LAST_SYNC_TIMESTAMP}
            </span>
          </div>

          <h2 className="text-lg font-semibold text-ink-primary font-display leading-snug mb-3">
            Global AI Alignment &amp; Security Telemetry
          </h2>

          {/* Filter Toggles */}
          <div className="flex flex-wrap gap-1.5 text-[11px]">
            <button
              onClick={() => setFilterType('all')}
              className={`px-2.5 py-1 rounded border font-medium transition-colors ${
                filterType === 'all'
                  ? 'bg-indigo-500 text-white border-indigo-500'
                  : 'bg-background border-border text-ink-secondary hover:text-ink-primary'
              }`}
            >
              All ({breaches.length})
            </button>

            <button
              onClick={() => setFilterType('autonomous_escape')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border font-medium transition-colors ${
                filterType === 'autonomous_escape'
                  ? 'bg-[#E11D48] text-white border-[#E11D48]'
                  : 'bg-background border-border text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#E11D48]" />
              <span>Autonomous Escape</span>
            </button>

            <button
              onClick={() => setFilterType('guardrail_bypass')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border font-medium transition-colors ${
                filterType === 'guardrail_bypass'
                  ? 'bg-[#254EDB] text-white border-[#254EDB]'
                  : 'bg-background border-border text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-[#254EDB]" />
              <span>Guardrail Bypass</span>
            </button>
          </div>
        </div>

        {/* Right / Bottom-Left Live Scrolling Breach Ticker */}
        <div
          data-lenis-prevent
          className="lg:absolute lg:top-5 lg:right-6 lg:bottom-5 z-10 m-4 lg:m-0 lg:w-80 bg-background-surface/90 backdrop-blur-md border border-border rounded-lg flex flex-col overflow-hidden shadow-sm max-h-64 lg:max-h-none"
        >
          <div className="px-4 py-2.5 border-b border-border bg-background/70 flex items-center justify-between text-[11px] font-mono text-ink-muted">
            <span>RECENT BREACHES ({visibleBreaches.length})</span>
            <span>CLICK TO INSPECT</span>
          </div>

          <div className="overflow-y-auto divide-y divide-border flex-1">
            {visibleBreaches.map((b) => {
              const color = getMarkerColor(b.breachType);
              const selected = drawerOpen && activeBreach?.id === b.id;
              return (
                <button
                  key={b.id}
                  onClick={() => handleSelectBreach(b)}
                  className={`w-full text-left px-4 py-3 transition-colors hover:bg-background/80 ${
                    selected ? 'bg-background' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-1">
                    <span className="inline-flex items-center gap-1.5 text-ink-muted">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: color }}
                      />
                      <span>{b.date}</span>
                    </span>
                    <span className="uppercase text-[10px] font-semibold text-ink-secondary">
                      {b.severity}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-ink-primary leading-snug mb-0.5">
                    {b.city} — {b.title}
                  </div>
                  <div className="text-[11px] text-ink-secondary truncate">
                    {b.targetInstitution}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Slide-Over Forensic Dossier */}
      {drawerOpen && activeBreach && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Forensic dossier: ${activeBreach.title}`}
        >
          <div
            className="fixed inset-0 bg-ink-primary/35 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />

          <aside
            data-lenis-prevent
            className="relative z-10 w-full max-w-xl bg-background-surface border-l border-border h-full overflow-y-auto shadow-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Badge
                      variant={
                        activeBreach.breachType === 'autonomous_escape' ? 'amber' : 'blue'
                      }
                      size="sm"
                    >
                      {activeBreach.category}
                    </Badge>
                    <Badge variant="slate" size="sm">
                      Severity: {activeBreach.severity.toUpperCase()}
                    </Badge>
                  </div>
                  <h3 className="text-2xl font-semibold text-ink-primary font-display leading-snug">
                    {activeBreach.title}
                  </h3>
                  <p className="text-xs font-mono text-ink-muted mt-1">
                    {activeBreach.city}, {activeBreach.country}
                  </p>
                </div>

                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 rounded-md text-ink-muted hover:text-ink-primary hover:bg-background transition-colors"
                  aria-label="Close forensic dossier"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-background p-4 rounded-md border border-border">
                <div>
                  <dt className="text-ink-muted flex items-center gap-1.5 mb-0.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Incident date</span>
                  </dt>
                  <dd className="font-mono font-semibold text-ink-primary">
                    {activeBreach.date}
                    {activeBreach.disclosedDate
                      ? ` (disclosed ${activeBreach.disclosedDate})`
                      : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-muted flex items-center gap-1.5 mb-0.5">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>Model / agent type</span>
                  </dt>
                  <dd className="font-medium text-ink-primary">
                    {activeBreach.modelOrAgentType}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-ink-muted flex items-center gap-1.5 mb-0.5">
                    <Target className="w-3.5 h-3.5" />
                    <span>Target institution</span>
                  </dt>
                  <dd className="font-medium text-ink-primary">
                    {activeBreach.targetInstitution}
                  </dd>
                </div>
              </dl>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#E11D48]" />
                  <span>Security impact</span>
                </h4>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {activeBreach.securityImpact}
                </p>
              </div>

              <div className="bg-background border-l-2 border-[#254EDB] p-4 rounded-r-md">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#254EDB] mb-1.5 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Technical alignment failure mechanism</span>
                </h4>
                <p className="text-sm text-ink-primary leading-relaxed">
                  {activeBreach.alignmentFailureMechanism}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-3">
                  Primary sources &amp; reviews
                </h4>
                <ul className="space-y-2">
                  {activeBreach.sources.map((src) => (
                    <li key={src.label}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 p-3 rounded-md bg-background border border-border hover:border-border-strong transition-colors group"
                      >
                        <div>
                          <div className="text-xs font-medium text-ink-primary group-hover:text-accent-blue">
                            {src.label}
                          </div>
                          <div className="text-[11px] font-mono text-ink-muted">
                            {src.type}
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-ink-muted group-hover:text-accent-blue flex-shrink-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
};
