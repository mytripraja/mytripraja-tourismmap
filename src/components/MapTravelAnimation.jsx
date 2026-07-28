import { Play, Pause, RotateCcw, Gauge } from 'lucide-react';

const SPEED_OPTIONS = [
  { label: '1×', value: 1 },
  { label: '2×', value: 2 },
  { label: '5×', value: 5 },
  { label: '10×', value: 10 },
];

/**
 * Playback controls for the route travel animation.
 * @param {{
 *   isPlaying: boolean,
 *   progress: number,
 *   speed: number,
 *   isComplete: boolean,
 *   onTogglePlay: () => void,
 *   onReset: () => void,
 *   onChangeSpeed: (speed: number) => void,
 *   distanceKm: number,
 * }} props
 */
export default function MapTravelAnimation({
  isPlaying,
  progress,
  speed,
  isComplete,
  onTogglePlay,
  onReset,
  onChangeSpeed,
  distanceKm,
}) {
  const progressPct = Math.round(progress * 100);
  const kmTraveled = Math.round(progress * (distanceKm || 0));

  return (
    <div className="glass-card flex items-center gap-3 rounded-2xl px-4 py-3">
      {/* Play / Pause */}
      <button
        onClick={onTogglePlay}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-amber text-brand-darker transition hover:bg-brand-amberDeep hover:scale-105 active:scale-95"
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
      </button>

      {/* Progress bar */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-amber to-brand-rose transition-[width] duration-100"
            style={{ width: `${progressPct}%` }}
          />
          {/* Animated glow dot at the tip */}
          <div
            className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-brand-amber shadow-[0_0_8px_rgba(245,158,11,0.6)] transition-[left] duration-100"
            style={{ left: `calc(${progressPct}% - 6px)` }}
          />
        </div>
        <div className="flex items-center justify-between text-[10px] text-brand-muted">
          <span>{kmTraveled} km traveled</span>
          <span>{progressPct}%</span>
        </div>
      </div>

      {/* Speed control */}
      <div className="flex items-center gap-1">
        <Gauge size={13} className="text-brand-muted" />
        {SPEED_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChangeSpeed(opt.value)}
            className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
              speed === opt.value
                ? 'bg-brand-amber/20 text-brand-amber'
                : 'text-brand-muted hover:bg-white/5 hover:text-brand-sub'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Reset */}
      <button
        onClick={onReset}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-brand-muted transition hover:bg-white/5 hover:text-brand-ink"
        aria-label="Reset animation"
      >
        <RotateCcw size={15} />
      </button>
    </div>
  );
}
