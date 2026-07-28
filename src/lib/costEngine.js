import { VEHICLE_TYPES } from '../config/tripConfig';

/**
 * @typedef {Object} CostResult
 * @property {number} totalCost
 * @property {string} breakdownLabel - human-readable one-liner explaining the math
 * @property {number} [chargingStopsNeeded] - EV only
 */

/**
 * @param {string} vehicleKey key into VEHICLE_TYPES
 * @param {number} distanceKm one-way distance
 * @param {boolean} roundTrip
 * @param {number} numPeople
 * @param {typeof import('../config/tripConfig').DEFAULT_RATES} rates
 * @param {number} [evRangeKm] required when vehicleKey is 'car_ev'
 * @returns {CostResult}
 */
export function calculateTripCost(vehicleKey, distanceKm, roundTrip, numPeople, rates, evRangeKm) {
  const vehicle = VEHICLE_TYPES[vehicleKey];
  const totalDistanceKm = roundTrip ? distanceKm * 2 : distanceKm;

  if (vehicle.kind === 'transit') {
    if (vehicleKey === 'flight') {
      const cost = (rates.flightBaseFare + totalDistanceKm * rates.flightPerKmPerPerson) * numPeople;
      return {
        totalCost: Math.round(cost),
        breakdownLabel: `${numPeople} × (₹${rates.flightBaseFare} base + ₹${rates.flightPerKmPerPerson}/km × ${totalDistanceKm.toFixed(0)}km)`,
      };
    }
    const perKmRate = vehicleKey === 'bus' ? rates.busPerKmPerPerson : rates.trainPerKmPerPerson;
    const cost = totalDistanceKm * perKmRate * numPeople;
    return {
      totalCost: Math.round(cost),
      breakdownLabel: `${numPeople} × ₹${perKmRate}/km × ${totalDistanceKm.toFixed(0)}km`,
    };
  }

  // Road vehicles: bike/car, petrol/diesel/EV
  if (vehicle.fuel === 'ev') {
    const kwhNeeded = totalDistanceKm * vehicle.consumptionKwhPerKm;
    const cost = kwhNeeded * rates.electricityPricePerKwh;
    const chargingStopsNeeded = evRangeKm ? Math.max(0, Math.ceil(totalDistanceKm / (evRangeKm * 0.85)) - 1) : 0;
    return {
      totalCost: Math.round(cost),
      breakdownLabel: `${totalDistanceKm.toFixed(0)}km × ${vehicle.consumptionKwhPerKm}kWh/km × ₹${rates.electricityPricePerKwh}/kWh`,
      chargingStopsNeeded,
    };
  }

  const pricePerLitre = vehicle.fuel === 'petrol' ? rates.petrolPricePerLitre : rates.dieselPricePerLitre;
  const litresNeeded = totalDistanceKm / vehicle.mileageKmPerLitre;
  const cost = litresNeeded * pricePerLitre;
  return {
    totalCost: Math.round(cost),
    breakdownLabel: `${totalDistanceKm.toFixed(0)}km ÷ ${vehicle.mileageKmPerLitre}km/L × ₹${pricePerLitre}/L`,
  };
}

/**
 * @param {number} totalCost
 * @param {number} budget
 */
export function compareToBudget(totalCost, budget) {
  const diff = budget - totalCost;
  return {
    withinBudget: diff >= 0,
    difference: Math.abs(Math.round(diff)),
  };
}
