import { useState } from 'react';
import { Loader2, Calendar, IndianRupee, Users, Repeat, Zap, Clock } from 'lucide-react';
import PlaceSearchInput from './PlaceSearchInput';
import VehicleSelector from './VehicleSelector';
import StopPointsField from './StopPointsField';

/** "YYYY-MM-DDTHH:MM" defaulting to one hour from now, for the datetime-local input's min/default */
function defaultDepartureLocal() {
  const d = new Date(Date.now() + 60 * 60 * 1000);
  d.setMinutes(0);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:00`;
}

/**
 * @param {{ onPlan: (input: object) => void, planning: boolean, error: string | null }} props
 */
export default function TripPlannerForm({ onPlan, planning, error }) {
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  const [stops, setStops] = useState([]);
  const [days, setDays] = useState(2);
  const [vehicleKey, setVehicleKey] = useState('car_petrol');
  const [evRangeKm, setEvRangeKm] = useState(300);
  const [roundTrip, setRoundTrip] = useState(true);
  const [numPeople, setNumPeople] = useState(2);
  const [budget, setBudget] = useState(5000);
  const [departureLocal, setDepartureLocal] = useState(defaultDepartureLocal());

  const canPlan = Boolean(origin && destination);

  function handleSubmit(e) {
    e.preventDefault();
    if (!canPlan) return;
    onPlan({
      origin: origin.center,
      destination: destination.center,
      stops: stops.map((s) => s.center),
      days,
      vehicleKey,
      evRangeKm: vehicleKey === 'car_ev' ? evRangeKm : undefined,
      roundTrip,
      numPeople,
      budget,
      departureDateTime: new Date(departureLocal),
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-black/5 bg-white/80 p-5 shadow-lg dark:border-white/10 dark:bg-white/5 dark:shadow-none"
    >
      <h2 className="font-serif text-xl font-semibold text-brand-ink dark:text-brand-mist">Plan your trip</h2>

      <PlaceSearchInput label="From" placeholder="Your starting point" onSelect={setOrigin} />
      <PlaceSearchInput label="To" placeholder="Where do you want to go?" onSelect={setDestination} />

      <StopPointsField
        stops={stops}
        onAdd={(s) => setStops((prev) => [...prev, s])}
        onRemove={(i) => setStops((prev) => prev.filter((_, idx) => idx !== i))}
      />

      <Field icon={<Clock size={13} />} label="When are you leaving?">
        <input
          type="datetime-local"
          value={departureLocal}
          onChange={(e) => setDepartureLocal(e.target.value)}
          className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5 dark:text-brand-mist"
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field icon={<Calendar size={13} />} label="Days">
          <input
            type="number"
            min={1}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5 dark:text-brand-mist"
          />
        </Field>
        <Field icon={<Users size={13} />} label="Travelers">
          <input
            type="number"
            min={1}
            value={numPeople}
            onChange={(e) => setNumPeople(Number(e.target.value))}
            className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5 dark:text-brand-mist"
          />
        </Field>
      </div>

      <VehicleSelector active={vehicleKey} onChange={setVehicleKey} />

      {vehicleKey === 'car_ev' && (
        <Field icon={<Zap size={13} />} label="EV range on a full charge (km)">
          <input
            type="number"
            min={50}
            value={evRangeKm}
            onChange={(e) => setEvRangeKm(Number(e.target.value))}
            className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5 dark:text-brand-mist"
          />
        </Field>
      )}

      <button
        type="button"
        onClick={() => setRoundTrip((r) => !r)}
        className="flex items-center gap-2 text-sm text-brand-slate dark:text-brand-mist/70"
      >
        <Repeat size={14} className={roundTrip ? 'text-brand-sage' : 'text-brand-slate/40 dark:text-brand-mist/30'} />
        {roundTrip ? 'Round trip (there & back)' : 'One-way only'}
      </button>

      <Field icon={<IndianRupee size={13} />} label="Your budget for this trip">
        <input
          type="number"
          min={0}
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5 dark:text-brand-mist"
        />
      </Field>

      {error && <p className="text-sm text-brand-vermilion">{error}</p>}

      <button
        type="submit"
        disabled={!canPlan || planning}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-vermilion px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#a8362a] disabled:opacity-40"
      >
        {planning && <Loader2 size={16} className="animate-spin" />}
        Plan my trip
      </button>
    </form>
  );
}

function Field({ icon, label, children }) {
  return (
    <label className="block space-y-1">
      <span className="flex items-center gap-1 text-xs font-medium uppercase tracking-wide text-brand-slate/60 dark:text-brand-mist/50">
        {icon}
        {label}
      </span>
      {children}
    </label>
  );
}
