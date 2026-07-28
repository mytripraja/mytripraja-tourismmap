import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useGeocodeSearch } from '../hooks/useGeocodeSearch';

/**
 * @param {{ label: string, placeholder: string, value: string, onSelect: (result: { placeName: string, center: [number, number] }) => void }} props
 */
export default function PlaceSearchInput({ label, placeholder, value, onSelect }) {
  const [query, setQuery] = useState(value || '');
  const { search, suggestions, clear } = useGeocodeSearch();

  function handlePick(result) {
    setQuery(result.placeName);
    clear();
    onSelect(result);
  }

  return (
    <div className="relative">
      <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-brand-slate/60 dark:text-brand-mist/50">{label}</label>
      <div className="flex items-center gap-2 rounded-xl border border-black/10 bg-white px-3 py-2.5 dark:border-white/10 dark:bg-white/5">
        <Search size={15} className="shrink-0 text-brand-slate/50 dark:text-brand-mist/40" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (e.target.value.length > 2) search(e.target.value);
            else clear();
          }}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-brand-ink focus:outline-none dark:text-brand-mist dark:placeholder:text-brand-mist/30"
        />
      </div>
      {suggestions.length > 0 && (
        <div className="absolute z-10 mt-1 w-full overflow-hidden rounded-xl border border-black/10 bg-white shadow-lg dark:border-white/10 dark:bg-[#123430]">
          {suggestions.map((s, i) => (
            <button
              key={`${s.placeName}-${i}`}
              onClick={() => handlePick(s)}
              className="flex w-full items-start gap-2 px-3 py-2 text-left text-sm text-brand-ink transition hover:bg-brand-marigold/10 dark:text-brand-mist dark:hover:bg-white/10"
            >
              <MapPin size={13} className="mt-0.5 shrink-0 text-brand-slate/50 dark:text-brand-mist/40" />
              {s.placeName}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
