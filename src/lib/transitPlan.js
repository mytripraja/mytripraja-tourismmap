import { findBusStations, findRailwayStations, findAirports } from './overpass';
import { distanceKm } from './geo';

const LOCAL_TRANSFER_RATE_PER_KM = 15; // flat estimate for the last-mile auto/taxi leg

/**
 * There's no free, real, complete public API for live bus/train/flight
 * schedules and fares in India (IRCTC has no public API; state/private
 * bus operators don't either; flight search needs a paid GDS). Rather
 * than fabricate specific bus numbers, train names, or transfer counts,
 * this finds REAL nearest stations/stops via OpenStreetMap (Overpass),
 * estimates the main-leg fare from the admin-configured flat rate, and
 * estimates a last-mile leg from the arrival station to the actual
 * destination — clearly labeled as an estimate, not a booked itinerary.
 *
 * @param {'bus' | 'train' | 'flight'} mode
 * @param {[number, number]} origin [lng, lat]
 * @param {[number, number]} destination [lng, lat]
 * @param {number} directDistanceKm
 * @param {boolean} roundTrip
 * @param {number} numPeople
 * @param {typeof import('../config/tripConfig').DEFAULT_RATES} rates
 */
export async function planTransitJourney(mode, origin, destination, directDistanceKm, roundTrip, numPeople, rates) {
  const finder = mode === 'bus' ? findBusStations : mode === 'train' ? findRailwayStations : findAirports;
  const searchRadius = mode === 'bus' ? 8000 : mode === 'train' ? 20000 : 80000;

  const [originStations, destinationStations] = await Promise.all([
    finder(origin, searchRadius),
    finder(destination, searchRadius),
  ]);

  if (originStations.length === 0 || destinationStations.length === 0) {
    return {
      mode,
      available: false,
      note:
        mode === 'bus'
          ? 'No bus stop/station found near one end of this route in OpenStreetMap data — this route may not have direct bus service, or it just isn\u2019t mapped yet.'
          : mode === 'train'
            ? 'No railway station found near one end of this route.'
            : 'No airport found near one end of this route.',
    };
  }

  const nearestOrigin = originStations.reduce((a, b) =>
    distanceKm(origin, a.center) < distanceKm(origin, b.center) ? a : b
  );
  const nearestDestination = destinationStations.reduce((a, b) =>
    distanceKm(destination, a.center) < distanceKm(destination, b.center) ? a : b
  );

  const totalDistanceKm = roundTrip ? directDistanceKm * 2 : directDistanceKm;
  let mainLegCost;
  if (mode === 'flight') {
    mainLegCost = Math.round((rates.flightBaseFare + totalDistanceKm * rates.flightPerKmPerPerson) * numPeople);
  } else {
    const perKm = mode === 'bus' ? rates.busPerKmPerPerson : rates.trainPerKmPerPerson;
    mainLegCost = Math.round(totalDistanceKm * perKm * numPeople);
  }

  const lastMileDistanceKm = distanceKm(nearestDestination.center, destination);
  const lastMile =
    lastMileDistanceKm > 0.5
      ? {
          distanceKm: Number(lastMileDistanceKm.toFixed(1)),
          estimatedCost: Math.round(lastMileDistanceKm * LOCAL_TRANSFER_RATE_PER_KM),
        }
      : null;

  return {
    mode,
    available: true,
    originStation: { ...nearestOrigin, distanceFromOriginKm: Number(distanceKm(origin, nearestOrigin.center).toFixed(1)) },
    destinationStation: { ...nearestDestination, distanceToDestinationKm: Number(lastMileDistanceKm.toFixed(1)) },
    mainLegCost,
    lastMile,
    note:
      mode === 'bus'
        ? 'Exact bus route, operator, and any transfers needed aren\u2019t available without a live schedule provider — check at the bus stand for the current direct/connecting service.'
        : mode === 'train'
          ? 'Book your specific train via IRCTC — this shows the nearest station and an estimated fare, not real-time seat availability or train numbers.'
          : 'Book your specific flight via an airline or travel site — this shows the nearest airport and an estimated fare, not real-time flight availability.',
  };
}
