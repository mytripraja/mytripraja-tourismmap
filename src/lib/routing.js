import { MAPTILER_KEY } from '../config/mapConfig';

/**
 * @typedef {Object} RouteOption
 * @property {GeoJSON.LineString} geometry
 * @property {number} distanceKm
 * @property {number} durationMinutes
 */

/**
 * Fetches a route through an ordered list of points (origin, any stop
 * points the customer added, destination) — MapTiler Directions first,
 * falling back to the free public OSRM demo server. Alternatives are
 * only meaningfully returned for simple origin→destination routes; once
 * stop points are involved most providers return a single through-route,
 * which is expected (not a bug).
 *
 * @param {[number, number][]} points at least 2: [origin, ...stops, destination]
 * @returns {Promise<RouteOption[]>}
 */
export async function fetchRoutes(points) {
  const viaMapTiler = await fetchFromMapTiler(points);
  if (viaMapTiler.length) return viaMapTiler;

  console.warn('MapTiler Directions unavailable — falling back to public OSRM.');
  return fetchFromOSRM(points);
}

function coordString(points) {
  return points.map(([lng, lat]) => `${lng},${lat}`).join(';');
}

async function fetchFromMapTiler(points) {
  if (!MAPTILER_KEY) return [];
  const url = `https://api.maptiler.com/directions/driving/${coordString(points)}.json?key=${MAPTILER_KEY}&geometries=geojson&alternatives=true`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`MapTiler Directions failed (${res.status})`);
    const data = await res.json();
    return (data.routes || []).map((route) => ({
      geometry: route.geometry,
      distanceKm: Number((route.distance / 1000).toFixed(1)),
      durationMinutes: Math.round(route.duration / 60),
    }));
  } catch (err) {
    console.warn('MapTiler Directions error:', err.message);
    return [];
  }
}

async function fetchFromOSRM(points) {
  const url = `https://router.project-osrm.org/route/v1/driving/${coordString(points)}?overview=full&geometries=geojson&alternatives=true`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`OSRM request failed (${res.status})`);
    const data = await res.json();
    return (data.routes || []).map((route) => ({
      geometry: route.geometry,
      distanceKm: Number((route.distance / 1000).toFixed(1)),
      durationMinutes: Math.round(route.duration / 60),
    }));
  } catch (err) {
    console.warn('OSRM fallback also unavailable:', err.message);
    return [];
  }
}

/** Evenly-spaced sample points along a route's coordinates, for weather/charging-stop lookups */
export function samplePointsAlongRoute(geometry, everyKm, totalDistanceKm) {
  const coords = geometry.coordinates;
  if (!coords || coords.length < 2) return [];
  const sampleCount = Math.max(1, Math.floor(totalDistanceKm / everyKm));
  const points = [];
  for (let i = 1; i <= sampleCount; i++) {
    const idx = Math.round((i / (sampleCount + 1)) * (coords.length - 1));
    points.push(coords[idx]);
  }
  return points;
}
