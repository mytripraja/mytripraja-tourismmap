import { useState } from 'react';
import { Zap, ChevronDown, ChevronUp } from 'lucide-react';

/**
 * @param {{ stations: any[] }} props
 */
export default function ChargingStationList({ stations }) {
  const [expandedId, setExpandedId] = useState(null);
  if (!stations?.length) return null;

  return (
    <div className="rounded-2xl border border-black/5 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
      <h3 className="mb-2 font-serif text-base font-semibold text-brand-ink dark:text-brand-mist">
        Charging stations en route
      </h3>
      <div className="space-y-2">
        {stations.map((s) => {
          const expanded = expandedId === s.id;
          return (
            <div key={s.id} className="rounded-xl border border-black/5 dark:border-white/10">
              <button
                onClick={() => setExpandedId(expanded ? null : s.id)}
                className="flex w-full items-start gap-2 p-3 text-left text-sm"
              >
                <Zap size={15} className="mt-0.5 shrink-0 text-brand-sage" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-brand-ink dark:text-brand-mist">{s.name}</p>
                  <p className="text-xs text-brand-slate/60 dark:text-brand-mist/50">
                    {s.operator} · {s.numberOfPoints} point{s.numberOfPoints === 1 ? '' : 's'}
                  </p>
                </div>
                {expanded ? (
                  <ChevronUp size={14} className="mt-0.5 shrink-0 text-brand-slate/50" />
                ) : (
                  <ChevronDown size={14} className="mt-0.5 shrink-0 text-brand-slate/50" />
                )}
              </button>

              {expanded && (
                <div className="space-y-1.5 border-t border-black/5 px-3 py-2.5 dark:border-white/10">
                  {s.connections?.length ? (
                    s.connections.map((c, i) => (
                      <div key={i} className="flex items-center justify-between text-xs">
                        <span className="text-brand-slate dark:text-brand-mist/70">
                          {c.type} {c.level ? `(${c.level})` : ''}
                        </span>
                        <span className="font-mono font-semibold text-brand-ink dark:text-brand-mist">
                          {c.powerKW ? `${c.powerKW} kW` : 'Power N/A'} × {c.quantity}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-brand-slate/50 dark:text-brand-mist/40">
                      No connector details available for this station.
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] text-brand-slate/50 dark:text-brand-mist/40">
        Live data from Open Charge Map — a public, crowd-sourced database. Verify availability before relying
        on any specific station.
      </p>
    </div>
  );
}
