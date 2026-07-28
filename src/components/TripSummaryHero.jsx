import { useState, useEffect } from 'react';
import { Navigation, Clock, IndianRupee, MapPin, Landmark, Hotel, UtensilsCrossed } from 'lucide-react';

const CountUp = ({ end, duration = 1500 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (typeof end !== 'number' || isNaN(end)) return;
    let startTimestamp = null;
    let rafId;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };
    rafId = window.requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [end, duration]);

  return <span>{count.toLocaleString('en-IN')}</span>;
};

export default function TripSummaryHero({ plan, spots = [], hotels = [], foodSpots = [] }) {
  if (!plan) return null;

  const distanceKm = Math.round(plan.primaryRoute?.distanceKm || 0);
  const durationMin = Math.round(plan.primaryRoute?.durationMinutes || 0);
  const durationHrs = Math.floor(durationMin / 60);
  const durationRemMin = durationMin % 60;
  const totalCost = Math.round(plan.cost?.totalCost || 0);
  const budget = plan.input?.budget || 1;
  const budgetPct = Math.min(Math.round((totalCost / budget) * 100), 150);
  const isOverBudget = totalCost > budget;

  const originLabel = plan.input?.originName || 'Start';
  const destLabel = plan.input?.destinationName || 'Destination';

  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const fillPct = Math.min(budgetPct, 100);
  const strokeDashoffset = circumference - (fillPct / 100) * circumference;

  return (
    <div className="relative rounded-2xl overflow-hidden glass-card p-6 md:p-8 text-brand-ink">
      {/* Animated background */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: 'linear-gradient(135deg, #0a0e1a 0%, #1e1b4b 40%, #1a1f36 60%, #0a0e1a 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradient-shift 8s ease infinite',
        }}
      />

      <div className="relative z-10">
        {/* Origin → Destination */}
        <div className="flex items-center justify-center gap-3 sm:gap-6 mb-8">
          <div className="text-center flex-1 min-w-0">
            <div className="flex items-center justify-center gap-1.5 text-brand-emerald mb-1">
              <MapPin size={14} />
              <span className="text-xs uppercase tracking-wider font-medium">Origin</span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold text-white truncate">{originLabel}</h3>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <div className="w-8 sm:w-16 h-px bg-gradient-to-r from-brand-emerald to-brand-amber" />
            <Navigation size={18} className="text-brand-amber animate-pulse" />
            <div className="w-8 sm:w-16 h-px bg-gradient-to-r from-brand-amber to-brand-rose" />
          </div>

          <div className="text-center flex-1 min-w-0">
            <div className="flex items-center justify-center gap-1.5 text-brand-rose mb-1">
              <MapPin size={14} />
              <span className="text-xs uppercase tracking-wider font-medium">Destination</span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold text-white truncate">{destLabel}</h3>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {/* Distance */}
          <div className="flex flex-col items-center p-4 rounded-xl bg-brand-elevated/50 border border-brand-border hover-lift">
            <MapPin className="text-brand-blue mb-2" size={20} />
            <span className="text-2xl sm:text-3xl font-bold text-white font-mono">
              <CountUp end={distanceKm} />
            </span>
            <span className="text-[10px] text-brand-sub uppercase tracking-wider mt-1">Kilometers</span>
          </div>

          {/* Duration */}
          <div className="flex flex-col items-center p-4 rounded-xl bg-brand-elevated/50 border border-brand-border hover-lift">
            <Clock className="text-brand-amber mb-2" size={20} />
            <span className="text-2xl sm:text-3xl font-bold text-white font-mono">
              {durationHrs > 0 ? <><CountUp end={durationHrs} />h</> : null}
              {' '}<CountUp end={durationRemMin} />m
            </span>
            <span className="text-[10px] text-brand-sub uppercase tracking-wider mt-1">Duration</span>
          </div>

          {/* Cost */}
          <div className="flex flex-col items-center p-4 rounded-xl bg-brand-elevated/50 border border-brand-border hover-lift">
            <IndianRupee className="text-brand-emerald mb-2" size={20} />
            <span className="text-2xl sm:text-3xl font-bold text-white font-mono">
              ₹<CountUp end={totalCost} />
            </span>
            <span className="text-[10px] text-brand-sub uppercase tracking-wider mt-1">Est. Cost</span>
          </div>

          {/* Budget ring */}
          <div className="flex flex-col items-center p-4 rounded-xl bg-brand-elevated/50 border border-brand-border hover-lift relative">
            <svg width="64" height="64" className="-rotate-90">
              <circle
                cx="32" cy="32" r={radius}
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="5" fill="none"
              />
              <circle
                cx="32" cy="32" r={radius}
                stroke={isOverBudget ? '#f43f5e' : '#10b981'}
                strokeWidth="5" fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                style={{ transition: 'stroke-dashoffset 1.5s ease-out' }}
              />
            </svg>
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-lg font-bold text-white mt-[-4px]">
              {budgetPct}%
            </span>
            <span className="text-[10px] text-brand-sub uppercase tracking-wider mt-1">
              {isOverBudget ? 'Over Budget' : 'Budget Used'}
            </span>
          </div>
        </div>

        {/* Recommendation badges */}
        <div className="flex flex-wrap justify-center gap-2">
          {spots.length > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-card/60 px-3 py-1.5 text-xs font-medium">
              <Landmark size={13} className="text-brand-violet" />
              {spots.length} Spot{spots.length !== 1 && 's'} nearby
            </span>
          )}
          {hotels.length > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-card/60 px-3 py-1.5 text-xs font-medium">
              <Hotel size={13} className="text-brand-blue" />
              {hotels.length} Hotel{hotels.length !== 1 && 's'}
            </span>
          )}
          {foodSpots.length > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-card/60 px-3 py-1.5 text-xs font-medium">
              <UtensilsCrossed size={13} className="text-brand-amber" />
              {foodSpots.length} Food spot{foodSpots.length !== 1 && 's'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
