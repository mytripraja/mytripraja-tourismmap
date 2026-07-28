import { OPENCHARGEMAP_KEY } from '../config/mapConfig';

/**
 * @typedef {Object} ChargingStation
 * @property {string} id
 * @property {string} name
 * @property {[number, number]} center [lng, lat]
 * @property {string} operator
 * @property {number} numberOfPoints
 * @property {string} [connectionTypes] comma-joined summary
 */

/**
 * Open Charge Map (openchargemap.org) is a free, crowd-sourced, genuinely
 * public database of EV charging locations worldwide — no fabricated data
 * here. A free API key is optional for light use but recommended (raises
 * rate limits): https://openchargemap.org/site/develop/api
 *
 * @param {[number, number]} center [lng, lat] — search around this point
 * @param {number} radiusKm
 * @returns {Promise<ChargingStation[]>}
 */
export async function fetchChargingStationsNear(center, radiusKm = 15) {
  const [lng, lat] = center;
  const params = new URLSearchParams({
    output: 'json',
    latitude: String(lat),
    longitude: String(lng),
    distance: String(radiusKm),
    distanceunit: 'km',
    maxresults: '10',
    compact: 'true',
    verbose: 'false',
  });
  if (OPENCHARGEMAP_KEY) params.set('key', OPENCHARGEMAP_KEY);

  try {
    const res = await fetch(`https://api.openchargemap.io/v3/poi/?${params.toString()}`);
    if (!res.ok) throw new Error(`Open Charge Map request failed (${res.status})`);
    const data = await res.json();

    return data.map((poi) => ({
      id: String(poi.ID),
      name: poi.AddressInfo?.Title || 'Charging station',
      center: [poi.AddressInfo?.Longitude, poi.AddressInfo?.Latitude],
      operator: poi.OperatorInfo?.Title || 'Unknown operator',
      numberOfPoints: poi.NumberOfPoints || 1,
      connectionTypes: (poi.Connections || []).map((c) => c.ConnectionType?.Title).filter(Boolean).join(', '),
      // Per-connector detail for the "select a station" view — real data
      // from Open Charge Map, not estimated.
      connections: (poi.Connections || []).map((c) => ({
        type: c.ConnectionType?.Title || 'Unknown connector',
        powerKW: c.PowerKW || null,
        level: c.Level?.Title || null,
        quantity: c.Quantity || 1,
      })),
    }));
  } catch (err) {
    console.warn('Open Charge Map lookup failed:', err.message);
    return [];
  }
}

/**
 * Looks up stations near each of several sample points along a route
 * (see routing.js's samplePointsAlongRoute) and flattens/dedupes the
 * results by station id.
 * @param {[number, number][]} samplePoints
 */
export async function fetchChargingStationsAlongRoute(samplePoints) {
  const results = await Promise.all(samplePoints.map((p) => fetchChargingStationsNear(p, 20)));
  const byId = new Map();
  results.flat().forEach((station) => byId.set(station.id, station));
  return [...byId.values()];
}
