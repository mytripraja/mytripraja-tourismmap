const OVERPASS_ENDPOINT = 'https://overpass-api.de/api/interpreter';

/**
 * Overpass QL (OpenStreetMap's query language) is free and public — no
 * key needed. This is real map data (whatever's been surveyed/tagged in
 * OSM), not a live/commercial API, so coverage varies by area; it's the
 * best honest option available without a paid provider.
 *
 * @param {string} query raw Overpass QL
 */
async function runOverpassQuery(query) {
  try {
    const res = await fetch(OVERPASS_ENDPOINT, {
      method: 'POST',
      body: `data=${encodeURIComponent(query)}`,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    });
    if (!res.ok) throw new Error(`Overpass request failed (${res.status})`);
    const data = await res.json();
    return data.elements || [];
  } catch (err) {
    console.warn('Overpass query failed:', err.message);
    return [];
  }
}

function toPoints(elements) {
  return elements
    .map((el) => {
      const lat = el.lat ?? el.center?.lat;
      const lon = el.lon ?? el.center?.lon;
      if (lat == null || lon == null) return null;
      return { id: `osm-${el.type}-${el.id}`, center: [lon, lat], tags: el.tags || {} };
    })
    .filter(Boolean);
}

/**
 * @param {[number, number]} point [lng, lat]
 * @param {number} radiusMeters
 */
export async function findFuelStations(point, radiusMeters = 5000) {
  const [lng, lat] = point;
  const q = `[out:json][timeout:15];node["amenity"="fuel"](around:${radiusMeters},${lat},${lng});out center;`;
  const elements = await runOverpassQuery(q);
  return toPoints(elements).map((p) => ({
    id: p.id,
    name: p.tags.name || p.tags.brand || 'Fuel station',
    center: p.center,
    // OSM fuel tags are inconsistently filled in India — default to "both
    // available" (true for the vast majority of Indian stations) rather
    // than showing "unknown" when the specific tag is simply missing.
    hasPetrol: p.tags['fuel:octane_91'] === 'yes' || p.tags['fuel:octane_95'] === 'yes' || !('fuel:diesel' in p.tags),
    hasDiesel: p.tags['fuel:diesel'] !== 'no',
    brand: p.tags.brand || null,
  }));
}

/** @param {[number, number]} point [lng, lat] */
export async function findRailwayStations(point, radiusMeters = 15000) {
  const [lng, lat] = point;
  const q = `[out:json][timeout:15];node["railway"="station"](around:${radiusMeters},${lat},${lng});out center;`;
  const elements = await runOverpassQuery(q);
  return toPoints(elements).map((p) => ({ id: p.id, name: p.tags.name || 'Railway station', center: p.center }));
}

/** @param {[number, number]} point [lng, lat] */
export async function findAirports(point, radiusMeters = 60000) {
  const [lng, lat] = point;
  const q = `[out:json][timeout:15];node["aeroway"="aerodrome"]["iata"](around:${radiusMeters},${lat},${lng});out center;`;
  const elements = await runOverpassQuery(q);
  return toPoints(elements).map((p) => ({
    id: p.id,
    name: p.tags.name || 'Airport',
    iata: p.tags.iata,
    center: p.center,
  }));
}

/** @param {[number, number]} point [lng, lat] */
export async function findBusStations(point, radiusMeters = 8000) {
  const [lng, lat] = point;
  const q = `[out:json][timeout:15];(node["amenity"="bus_station"](around:${radiusMeters},${lat},${lng});node["highway"="bus_stop"](around:${radiusMeters},${lat},${lng}););out center;`;
  const elements = await runOverpassQuery(q);
  return toPoints(elements).map((p) => ({ id: p.id, name: p.tags.name || 'Bus stop', center: p.center }));
}
