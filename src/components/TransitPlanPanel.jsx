import { Bus, TrainFront, Plane, MapPin, ArrowRight, IndianRupee, CircleAlert, CheckCircle2, AlertTriangle } from 'lucide-react';

const ICONS = { bus: Bus, train: TrainFront, flight: Plane };
const STATION_LABELS = { bus: 'bus stop', train: 'railway station', flight: 'airport' };

/**
 * @param {{ transit: any, budget: number, budgetComparison: { withinBudget: boolean, difference: number } | null }} props
 */
export default function TransitPlanPanel({ transit, budget, budgetComparison }) {
  const Icon = ICONS[transit.mode];

  if (!transit.available) {
    return (
      <div className="rounded-2xl border border-brand-vermilion/20 bg-brand-vermilion/5 p-4">
        <div className="flex items-center gap-1.5 font-serif text-base font-semibold text-brand-vermilion">
          <Icon size={16} />
          No {transit.mode} option found
        </div>
        <p className="mt-2 flex items-start gap-1.5 text-sm text-brand-slate dark:text-brand-mist/70">
          <CircleAlert size={14} className="mt-0.5 shrink-0" />
          {transit.note}
        </p>
      </div>
    );
  }

  const totalCost = transit.mainLegCost + (transit.lastMile?.estimatedCost || 0);

  return (
    <div className="space-y-3 rounded-2xl border border-black/5 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
      <h3 className="flex items-center gap-1.5 font-serif text-base font-semibold text-brand-ink dark:text-brand-mist">
        <Icon size={16} />
        Your {transit.mode} journey
      </h3>

      <div className="flex items-center gap-2 rounded-xl border border-black/5 p-3 text-sm dark:border-white/10">
        <MapPin size={14} className="shrink-0 text-brand-ink dark:text-brand-mist" />
        <div className="min-w-0">
          <p className="text-brand-ink dark:text-brand-mist">{transit.originStation.name}</p>
          <p className="text-xs text-brand-slate/60 dark:text-brand-mist/50">
            {transit.originStation.distanceFromOriginKm} km from your start point
          </p>
        </div>
      </div>

      <div className="flex justify-center text-brand-slate/40">
        <ArrowRight size={16} />
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-black/5 p-3 text-sm dark:border-white/10">
        <MapPin size={14} className="shrink-0 text-brand-marigoldDeep" />
        <div className="min-w-0">
          <p className="text-brand-ink dark:text-brand-mist">{transit.destinationStation.name}</p>
          <p className="text-xs text-brand-slate/60 dark:text-brand-mist/50">
            Nearest {STATION_LABELS[transit.mode]} to your destination
          </p>
        </div>
      </div>

      {transit.lastMile && (
        <div className="rounded-xl border border-dashed border-black/10 p-3 text-xs text-brand-slate dark:border-white/10 dark:text-brand-mist/70">
          Last-mile from there to your destination: ~{transit.lastMile.distanceKm} km by taxi/auto, est. ₹
          {transit.lastMile.estimatedCost}
        </div>
      )}

      <div className="flex items-center justify-between border-t border-black/5 pt-3 dark:border-white/10">
        <span className="text-sm text-brand-slate dark:text-brand-mist/70">Estimated total cost</span>
        <span className="flex items-center gap-1 font-mono text-lg font-bold text-brand-ink dark:text-brand-mist">
          <IndianRupee size={15} />
          {totalCost}
        </span>
      </div>

      {budgetComparison && (
        <div
          className={`flex items-center gap-2 rounded-xl p-3 text-sm ${
            budgetComparison.withinBudget ? 'bg-brand-sage/10 text-brand-sage' : 'bg-brand-vermilion/10 text-brand-vermilion'
          }`}
        >
          {budgetComparison.withinBudget ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
          {budgetComparison.withinBudget
            ? `Within your ₹${budget} budget, with ₹${budgetComparison.difference} to spare.`
            : `Over your ₹${budget} budget by ₹${budgetComparison.difference}.`}
        </div>
      )}

      <p className="flex items-start gap-1.5 text-[11px] text-brand-slate/50 dark:text-brand-mist/40">
        <CircleAlert size={12} className="mt-0.5 shrink-0" />
        {transit.note}
      </p>
    </div>
  );
}
