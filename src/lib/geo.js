/** Haversine distance in km between two [lng, lat] points */
export function distanceKm([lng1, lat1], [lng2, lat2]) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}

/** Minimum distance in km from a point to any coordinate along a route's LineString */
export function distanceToRouteKm(point, routeGeometry) {
  const coords = routeGeometry.coordinates;
  let min = Infinity;
  // Sampling every coordinate is fine at typical route resolutions (a few
  // hundred points) — no need for a full point-to-segment projection here.
  for (const c of coords) {
    const d = distanceKm(point, c);
    if (d < min) min = d;
  }
  return min;
}
