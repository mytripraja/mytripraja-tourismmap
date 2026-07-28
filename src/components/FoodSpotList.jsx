import { UtensilsCrossed, Star } from 'lucide-react';

/**
 * @param {{ foodSpots: any[] }} props
 */
export default function FoodSpotList({ foodSpots }) {
  if (!foodSpots?.length) return null;
  return (
    <div className="rounded-2xl border border-black/5 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
      <h3 className="mb-2 flex items-center gap-1.5 font-serif text-base font-semibold text-brand-ink dark:text-brand-mist">
        <UtensilsCrossed size={16} />
        Food near your destination
      </h3>
      <div className="space-y-2">
        {foodSpots.map((f) => (
          <div key={f.id} className="flex items-center gap-3 rounded-xl border border-black/5 p-3 dark:border-white/10">
            {f.photos?.[0] && <img src={f.photos[0]} alt={f.name} className="h-14 w-14 shrink-0 rounded-lg object-cover" />}
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-brand-ink dark:text-brand-mist">{f.name}</p>
              <p className="text-xs text-brand-slate/60 dark:text-brand-mist/50">{f.cuisine} · {f.priceRange}</p>
            </div>
            {f.rating && (
              <span className="flex shrink-0 items-center gap-0.5 text-xs font-semibold text-brand-marigoldDeep">
                <Star size={12} className="fill-brand-marigoldDeep" />
                {f.rating}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
