import { Landmark, PlayCircle } from 'lucide-react';

/**
 * @param {{ spots: any[] }} props
 */
export default function SpotList({ spots }) {
  if (!spots?.length) return null;
  return (
    <div className="rounded-2xl border border-black/5 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
      <h3 className="mb-2 flex items-center gap-1.5 font-serif text-base font-semibold text-brand-ink dark:text-brand-mist">
        <Landmark size={16} />
        Recommended along the way
      </h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {spots.map((s) => (
          <div key={s.id} className="overflow-hidden rounded-xl border border-black/5 dark:border-white/10">
            {s.photos?.[0] && <img src={s.photos[0]} alt={s.name} className="h-28 w-full object-cover" />}
            <div className="p-3">
              <p className="font-medium text-brand-ink dark:text-brand-mist">{s.name}</p>
              <p className="text-xs capitalize text-brand-slate/60 dark:text-brand-mist/50">
                {s.category} · {s._distanceKm.toFixed(1)} km off route
              </p>
              {s.description && <p className="mt-1 text-xs text-brand-slate/70 dark:text-brand-mist/60">{s.description}</p>}
              {s.videoUrl && (
                <a
                  href={s.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 flex items-center gap-1 text-xs text-brand-sky underline-offset-2 hover:underline"
                >
                  <PlayCircle size={12} />
                  Watch video
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
