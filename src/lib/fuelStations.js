import { findFuelStations } from './overpass';

/**
 * @param {[number, number][]} samplePoints - from routing.js's samplePointsAlongRoute
 */
export async function fetchFuelStationsAlongRoute(samplePoints) {
  const results = await Promise.all(samplePoints.map((p) => findFuelStations(p, 6000)));
  const byId = new Map();
  results.flat().forEach((station) => byId.set(station.id, station));
  return [...byId.values()];
}
