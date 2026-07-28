import { IndianRupee, CheckCircle2, AlertTriangle, Zap } from 'lucide-react';

/**
 * @param {{ cost: any, budgetComparison: { withinBudget: boolean, difference: number }, budget: number }} props
 */
export default function CostBreakdownPanel({ cost, budgetComparison, budget }) {
  return (
    <div className="space-y-3 rounded-2xl border border-black/5 bg-white/80 p-4 dark:border-white/10 dark:bg-white/5">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wide text-brand-slate/60 dark:text-brand-mist/50">Estimated trip cost</span>
        <span className="flex items-center gap-1 font-mono text-xl font-bold text-brand-ink dark:text-brand-mist">
          <IndianRupee size={16} />
          {cost.totalCost}
        </span>
      </div>
      <p className="font-mono text-xs text-brand-slate/60 dark:text-brand-mist/50">{cost.breakdownLabel}</p>

      {typeof cost.chargingStopsNeeded === 'number' && (
        <p className="flex items-center gap-1.5 text-xs text-brand-sage">
          <Zap size={12} />
          Estimated {cost.chargingStopsNeeded} charging stop{cost.chargingStopsNeeded === 1 ? '' : 's'} needed en route
        </p>
      )}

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
    </div>
  );
}
