import { CloudRain, Sun, Clock, CircleAlert } from 'lucide-react';

/**
 * @param {{ departureDateTime: Date, arrivalDateTime: Date, forecast: any }} props
 */
export default function ArrivalForecastPanel({ departureDateTime, arrivalDateTime, forecast }) {
  const fmt = (d) =>
    d.toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

  return (
    <div className="rounded-2xl border border-black/5 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
      <h3 className="mb-3 flex items-center gap-1.5 font-serif text-base font-semibold text-brand-ink dark:text-brand-mist">
        <Clock size={16} />
        Departure & arrival
      </h3>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-xs uppercase tracking-wide text-brand-slate/60 dark:text-brand-mist/50">Leaving</p>
          <p className="font-medium text-brand-ink dark:text-brand-mist">{fmt(departureDateTime)}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-brand-slate/60 dark:text-brand-mist/50">Arriving</p>
          <p className="font-medium text-brand-ink dark:text-brand-mist">{fmt(arrivalDateTime)}</p>
        </div>
      </div>

      <div className="mt-3 border-t border-black/5 pt-3 dark:border-white/10">
        {forecast?.available ? (
          <div className="flex items-center gap-2 text-sm">
            {forecast.rainy ? (
              <CloudRain size={18} className="text-brand-sky" />
            ) : (
              <Sun size={18} className="text-brand-marigoldDeep" />
            )}
            <span className="text-brand-ink dark:text-brand-mist">
              {forecast.temperatureC}°C, {forecast.condition}
              {forecast.rainProbability != null && ` · ${forecast.rainProbability}% chance of rain`}
            </span>
          </div>
        ) : (
          <p className="flex items-center gap-1.5 text-xs text-brand-slate/60 dark:text-brand-mist/50">
            <CircleAlert size={13} />
            {forecast?.reason || 'Forecast unavailable for this date/time.'}
          </p>
        )}
      </div>
    </div>
  );
}
