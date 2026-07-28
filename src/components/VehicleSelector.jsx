import { Bike, Car, Zap, Bus, TrainFront, Plane } from 'lucide-react';
import { VEHICLE_TYPES } from '../config/tripConfig';

const ICONS = {
  bike_petrol: Bike,
  car_petrol: Car,
  car_diesel: Car,
  car_ev: Zap,
  bus: Bus,
  train: TrainFront,
  flight: Plane,
};

/**
 * @param {{ active: string, onChange: (key: string) => void }} props
 */
export default function VehicleSelector({ active, onChange }) {
  const roadTypes = Object.entries(VEHICLE_TYPES).filter(([, v]) => v.kind === 'road');
  const transitTypes = Object.entries(VEHICLE_TYPES).filter(([, v]) => v.kind === 'transit');

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wide text-brand-slate/60 dark:text-brand-mist/50">Drive yourself</p>
      <div className="grid grid-cols-4 gap-2">
        {roadTypes.map(([key, v]) => (
          <Chip key={key} active={active === key} icon={ICONS[key]} label={v.label} onClick={() => onChange(key)} />
        ))}
      </div>
      <p className="pt-1 text-xs font-medium uppercase tracking-wide text-brand-slate/60 dark:text-brand-mist/50">Or take</p>
      <div className="grid grid-cols-3 gap-2">
        {transitTypes.map(([key, v]) => (
          <Chip key={key} active={active === key} icon={ICONS[key]} label={v.label} onClick={() => onChange(key)} />
        ))}
      </div>
    </div>
  );
}

function Chip({ active, icon: Icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-xs font-semibold transition ${
        active
          ? 'border-brand-marigold bg-brand-marigold/10 text-brand-marigoldDeep'
          : 'border-black/10 text-brand-slate hover:bg-black/5 dark:border-white/10 dark:text-brand-mist/60 dark:hover:bg-white/10'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );
}
