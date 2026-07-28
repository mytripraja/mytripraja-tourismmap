import { CloudRain, Sun } from 'lucide-react';

/**
 * @param {{ timeline: { label: string, temperatureC: number, condition: string, rainy: boolean }[] }} props
 */
export default function WeatherAlongRoutePanel({ timeline }) {
  if (!timeline?.length) return null;
  return (
    <div className="rounded-2xl border border-black/5 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
      <h3 className="mb-3 font-serif text-base font-semibold text-brand-ink dark:text-brand-mist">Weather along the way</h3>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {timeline.map((w, i) => (
          <div key={i} className="flex min-w-[92px] flex-col items-center gap-1 rounded-xl border border-black/5 bg-white p-3 text-center dark:border-white/10 dark:bg-white/10">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-slate/60 dark:text-brand-mist/50">{w.label}</span>
            {w.rainy ? <CloudRain size={20} className="text-brand-sky" /> : <Sun size={20} className="text-brand-marigoldDeep" />}
            <span className="font-mono text-sm font-semibold text-brand-ink dark:text-brand-mist">{w.temperatureC}°C</span>
            <span className="text-[10px] text-brand-slate/60 dark:text-brand-mist/50">{w.condition}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
