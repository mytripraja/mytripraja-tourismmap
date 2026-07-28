import { Hotel, Star } from 'lucide-react';

/**
 * @param {{ hotels: any[] }} props
 */
export default function HotelList({ hotels }) {
  if (!hotels?.length) return null;
  return (
    <div className="rounded-2xl border border-black/5 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
      <h3 className="mb-2 flex items-center gap-1.5 font-serif text-base font-semibold text-brand-ink dark:text-brand-mist">
        <Hotel size={16} />
        Stays near your destination
      </h3>
      <div className="space-y-2">
        {hotels.map((h) => (
          <div key={h.id} className="flex items-center gap-3 rounded-xl border border-black/5 p-3 dark:border-white/10">
            {h.photos?.[0] && <img src={h.photos[0]} alt={h.name} className="h-14 w-14 shrink-0 rounded-lg object-cover" />}
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-brand-ink dark:text-brand-mist">{h.name}</p>
              <p className="text-xs text-brand-slate/60 dark:text-brand-mist/50">{h.priceRange}</p>
            </div>
            {h.rating && (
              <span className="flex shrink-0 items-center gap-0.5 text-xs font-semibold text-brand-marigoldDeep">
                <Star size={12} className="fill-brand-marigoldDeep" />
                {h.rating}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
