import { MapPin, Navigation, IndianRupee, Gauge, Zap, Fuel } from 'lucide-react';
import { VEHICLE_ILLUSTRATIONS } from './VehicleIllustrations';
import { VEHICLE_TYPES } from '../config/tripConfig';

/**
 * Hero component showing the selected vehicle illustration with journey details.
 */
export default function VehicleShowcase({
  vehicleKey,
  origin,
  destination,
  originName,
  destinationName,
  distanceKm,
  cost,
}) {
  const Illustration = VEHICLE_ILLUSTRATIONS[vehicleKey] || VEHICLE_ILLUSTRATIONS.car_petrol;
  const vehicleConfig = VEHICLE_TYPES[vehicleKey] || { label: 'Vehicle', kind: 'road' };

  const isEV = vehicleKey === 'car_ev';
  const isFlight = vehicleKey === 'flight';
  const isTrain = vehicleKey === 'train';

  // Build spec label
  let specLabel = '';
  if (vehicleConfig.mileageKmPerLitre) {
    specLabel = `${vehicleConfig.mileageKmPerLitre} km/L`;
  } else if (vehicleConfig.consumptionKwhPerKm) {
    specLabel = `${vehicleConfig.consumptionKwhPerKm * 1000} Wh/km`;
  } else if (vehicleConfig.kind === 'transit') {
    specLabel = 'Public transport';
  }

  const totalCost = cost?.totalCost ? `₹${Math.round(cost.totalCost).toLocaleString('en-IN')}` : '';

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-brand-border glass-card">
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-brand-amber/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-brand-blue/5 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:gap-10">
        {/* Left: Journey info */}
        <div className="flex-1 space-y-5 animate-fade-in-up">
          {/* Vehicle badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-amber/20 bg-brand-amber/5 px-3 py-1.5">
            {isEV ? (
              <Zap size={14} className="text-brand-emerald" />
            ) : (
              <Fuel size={14} className="text-brand-amber" />
            )}
            <span className="text-xs font-semibold text-brand-amber">{vehicleConfig.label}</span>
          </div>

          <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
            Your Journey
          </h2>

          {/* Origin → Destination */}
          <div className="flex items-center gap-3">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-emerald/20">
              <MapPin size={12} className="text-brand-emerald" />
            </div>
            <span className="text-sm text-brand-sub truncate">{originName || 'Starting Point'}</span>
            <div className="h-px flex-1 bg-gradient-to-r from-brand-emerald/40 to-brand-rose/40" />
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-rose/20">
              <Navigation size={12} className="text-brand-rose" />
            </div>
            <span className="text-sm text-brand-sub truncate">{destinationName || 'Destination'}</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <StatCard
              icon={<Navigation size={16} className="text-brand-blue" />}
              label="Distance"
              value={`${Math.round(distanceKm || 0)} km`}
            />
            <StatCard
              icon={<IndianRupee size={16} className="text-brand-amber" />}
              label="Est. Cost"
              value={totalCost}
              highlight
            />
            <StatCard
              icon={<Gauge size={16} className="text-brand-emerald" />}
              label="Vehicle Spec"
              value={specLabel}
            />
          </div>
        </div>

        {/* Right: Vehicle illustration */}
        <div className="relative flex flex-1 items-center justify-center lg:min-h-[220px]">
          {/* Floating animation wrapper */}
          <div className="w-full max-w-[320px] animate-float drop-shadow-2xl">
            <Illustration />
          </div>

          {/* Decorative ground line */}
          <div className="absolute bottom-4 left-1/2 w-[80%] -translate-x-1/2 opacity-20">
            {isFlight ? (
              <div className="h-px w-full border-t-2 border-dashed border-brand-blue/50" />
            ) : isTrain ? (
              <div className="flex h-1 w-full items-center gap-1">
                {[...Array(20)].map((_, i) => (
                  <div key={i} className="h-0.5 w-3 bg-brand-muted/50" />
                ))}
              </div>
            ) : (
              <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-amber/60 to-transparent" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, highlight = false }) {
  return (
    <div className="rounded-xl border border-brand-border bg-brand-dark/40 p-3">
      <div className="mb-1 flex items-center gap-1.5 text-xs text-brand-muted">{icon} {label}</div>
      <div className={`text-lg font-bold font-mono ${highlight ? 'text-brand-amber' : 'text-white'}`}>
        {value || '—'}
      </div>
    </div>
  );
}
