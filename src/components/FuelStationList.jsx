import { useState } from 'react';
import { Fuel, ChevronDown, ChevronUp, Check, X } from 'lucide-react';

/**
 * @param {{ stations: any[] }} props
 */
export default function FuelStationList({ stations }) {
  const [expandedId, setExpandedId] = useState(null);
  if (!stations?.length) return null;

  return (
    <div className="rounded-2xl border border-black/5 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
      <h3 className="mb-2 font-serif text-base font-semibold text-brand-ink dark:text-brand-mist">
        Fuel stations en route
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
                <Fuel size={15} className="mt-0.5 shrink-0 text-brand-marigoldDeep" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-brand-ink dark:text-brand-mist">{s.name}</p>
                  {s.brand && <p className="text-xs text-brand-slate/60 dark:text-brand-mist/50">{s.brand}</p>}
                </div>
                {expanded ? (
                  <ChevronUp size={14} className="mt-0.5 shrink-0 text-brand-slate/50" />
                ) : (
                  <ChevronDown size={14} className="mt-0.5 shrink-0 text-brand-slate/50" />
                )}
              </button>

              {expanded && (
                <div className="space-y-1.5 border-t border-black/5 px-3 py-2.5 text-xs dark:border-white/10">
                  <div className="flex items-center gap-1.5">
                    {s.hasPetrol ? <Check size={13} className="text-brand-sage" /> : <X size={13} className="text-brand-vermilion" />}
                    <span className="text-brand-slate dark:text-brand-mist/70">Petrol</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {s.hasDiesel ? <Check size={13} className="text-brand-sage" /> : <X size={13} className="text-brand-vermilion" />}
                    <span className="text-brand-slate dark:text-brand-mist/70">Diesel</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] text-brand-slate/50 dark:text-brand-mist/40">
        From OpenStreetMap data — fuel-type tags aren't always filled in for every station, so "available"
        defaults to yes when unspecified rather than showing a false "no."
      </p>
    </div>
  );
}
