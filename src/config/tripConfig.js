/**
 * Vehicle/transport taxonomy for the trip planner.
 * 'road' modes (bike/car) compute cost from fuel or electricity;
 * 'transit' modes (bus/train/flight) use a flat admin-configurable rate,
 * since there's no free, real, per-route ticket-pricing API to integrate
 * honestly — this is a deliberate simplification, not a hidden one.
 */
export const VEHICLE_TYPES = {
  bike_petrol: { label: 'Bike (Petrol)', kind: 'road', fuel: 'petrol', mileageKmPerLitre: 45 },
  car_petrol: { label: 'Car (Petrol)', kind: 'road', fuel: 'petrol', mileageKmPerLitre: 15 },
  car_diesel: { label: 'Car (Diesel)', kind: 'road', fuel: 'diesel', mileageKmPerLitre: 18 },
  car_ev: { label: 'Car (EV)', kind: 'road', fuel: 'ev', consumptionKwhPerKm: 0.15 },
  bus: { label: 'Bus', kind: 'transit' },
  train: { label: 'Train', kind: 'transit' },
  flight: { label: 'Flight', kind: 'transit' },
};

/** Used only until config/fuelRates and config/transportRates exist in Firestore */
export const DEFAULT_RATES = {
  petrolPricePerLitre: 103,
  dieselPricePerLitre: 94,
  electricityPricePerKwh: 8,
  busPerKmPerPerson: 1.2,
  trainPerKmPerPerson: 0.9,
  flightBaseFare: 2000,
  flightPerKmPerPerson: 6,
};
