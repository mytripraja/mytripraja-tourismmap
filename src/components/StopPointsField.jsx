import { useState } from 'react';
import { Plus, X, MapPin } from 'lucide-react';
import PlaceSearchInput from './PlaceSearchInput';

/**
 * @param {{ stops: { placeName: string, center: [number, number] }[], onAdd: (stop: object) => void, onRemove: (index: number) => void }} props
 */
export default function StopPointsField({ stops, onAdd, onRemove }) {
  const [adding, setAdding] = useState(false);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wide text-brand-slate/60 dark:text-brand-mist/50">
          Stop points (optional)
        </span>
        {!adding && (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="flex items-center gap-1 text-xs font-semibold text-brand-sky dark:text-brand-sky"
          >
            <Plus size={12} />
            Add a stop
          </button>
        )}
      </div>

      {stops.map((stop, i) => (
        <div
          key={i}
          className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5"
        >
          <MapPin size={13} className="shrink-0 text-brand-sky" />
          <span className="min-w-0 flex-1 truncate text-brand-ink dark:text-brand-mist">{stop.placeName}</span>
          <button
            type="button"
            onClick={() => onRemove(i)}
            aria-label="Remove stop"
            className="shrink-0 text-brand-slate/50 hover:text-brand-vermilion dark:text-brand-mist/40"
          >
            <X size={14} />
          </button>
        </div>
      ))}

      {adding && (
        <div className="rounded-xl border border-dashed border-black/15 p-2 dark:border-white/15">
          <PlaceSearchInput
            label=""
            placeholder="Search a place to stop at along the way…"
            onSelect={(result) => {
              onAdd(result);
              setAdding(false);
            }}
          />
          <button
            type="button"
            onClick={() => setAdding(false)}
            className="mt-1 text-xs text-brand-slate/50 hover:text-brand-ink dark:text-brand-mist/40"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
