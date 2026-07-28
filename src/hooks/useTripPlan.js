import { useState } from 'react';
import { fetchRoutes, samplePointsAlongRoute } from '../lib/routing';
import { calculateTripCost, compareToBudget } from '../lib/costEngine';
import { fetchChargingStationsAlongRoute } from '../lib/chargingStations';
import { fetchFuelStationsAlongRoute } from '../lib/fuelStations';
import { fetchWeatherAlongRoute } from '../lib/weatherAlongRoute';
import { fetchForecastAt, calculateArrival } from '../lib/weatherForecast';
import { planTransitJourney } from '../lib/transitPlan';
import { VEHICLE_TYPES } from '../config/tripConfig';

/**
 * @typedef {Object} TripPlanInput
 * @property {[number, number]} origin [lng, lat]
 * @property {[number, number][]} stops additional waypoints, in order
 * @property {[number, number]} destination [lng, lat]
 * @property {string} vehicleKey
 * @property {number} evRangeKm
 * @property {boolean} roundTrip
 * @property {number} numPeople
 * @property {number} budget
 * @property {Date} departureDateTime
 */

export function useTripPlan(rates) {
  const [plan, setPlan] = useState(null);
  const [planning, setPlanning] = useState(false);
  const [error, setError] = useState(null);

  /** @param {TripPlanInput} input */
  async function planTrip(input) {
    setPlanning(true);
    setError(null);
    try {
      const vehicle = VEHICLE_TYPES[input.vehicleKey];
      const allPoints = [input.origin, ...(input.stops || []), input.destination];
      const routes = await fetchRoutes(allPoints);

      if (routes.length === 0) {
        setError('Could not calculate a route — check your connection or try different points.');
        setPlan(null);
        return;
      }

      const primaryRoute = routes[0];
      const alternativeRoutes = routes.slice(1, 3);

      const arrivalDateTime = calculateArrival(input.departureDateTime, primaryRoute.durationMinutes);
      const destinationForecast = await fetchForecastAt(input.destination, arrivalDateTime);

      const samplePoints = samplePointsAlongRoute(primaryRoute.geometry, 80, primaryRoute.distanceKm);
      const weatherTimeline = await fetchWeatherAlongRoute(samplePoints, input.origin, input.destination);

      if (vehicle.kind === 'transit') {
        // Bus/train/flight: a fundamentally different plan shape — nearest
        // real stations + last-mile, not a fuel/charging cost breakdown.
        const transit = await planTransitJourney(
          input.vehicleKey,
          input.origin,
          input.destination,
          primaryRoute.distanceKm,
          input.roundTrip,
          input.numPeople,
          rates
        );
        const budgetComparison = transit.available
          ? compareToBudget(transit.mainLegCost + (transit.lastMile?.estimatedCost || 0), input.budget)
          : null;

        setPlan({
          input,
          kind: 'transit',
          primaryRoute,
          alternativeRoutes,
          transit,
          budgetComparison,
          arrivalDateTime,
          destinationForecast,
          weatherTimeline,
        });
        return;
      }

      // Drive-yourself: bike/car, petrol/diesel/EV
      const cost = calculateTripCost(
        input.vehicleKey,
        primaryRoute.distanceKm,
        input.roundTrip,
        input.numPeople,
        rates,
        input.evRangeKm
      );
      const budgetComparison = compareToBudget(cost.totalCost, input.budget);

      const [chargingStations, fuelStations] = await Promise.all([
        input.vehicleKey === 'car_ev' ? fetchChargingStationsAlongRoute(samplePoints) : Promise.resolve([]),
        vehicle.fuel === 'petrol' || vehicle.fuel === 'diesel'
          ? fetchFuelStationsAlongRoute(samplePoints)
          : Promise.resolve([]),
      ]);

      setPlan({
        input,
        kind: 'drive',
        primaryRoute,
        alternativeRoutes,
        cost,
        budgetComparison,
        chargingStations,
        fuelStations,
        arrivalDateTime,
        destinationForecast,
        weatherTimeline,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setPlanning(false);
    }
  }

  return { plan, planning, error, planTrip };
}
