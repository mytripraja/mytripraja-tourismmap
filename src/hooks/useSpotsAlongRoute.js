import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';
import { distanceToRouteKm, distanceKm } from '../lib/geo';

/**
 * Admin-managed tourismSpots collection, filtered to ones actually near
 * the chosen route (not just anywhere in Tamil Nadu) — this is what
 * powers "recommended spots along the way."
 *
 * @param {GeoJSON.LineString | null} routeGeometry
 * @param {[number, number] | null} destination [lng, lat] — spots very
 *   near the destination are always included even if the route-buffer
 *   check would otherwise miss them (e.g. short trips)
 * @param {number} bufferKm
 */
export function useSpotsAlongRoute(routeGeometry, destination, bufferKm = 10) {
  const [allSpots, setAllSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDocs(collection(db, 'tourismSpots')).then((snap) => {
      setAllSpots(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
  }, []);

  if (!routeGeometry || allSpots.length === 0) {
    return { spots: [], loading };
  }

  const spots = allSpots
    .map((spot) => {
      const point = [spot.lng, spot.lat];
      const routeDist = distanceToRouteKm(point, routeGeometry);
      const destDist = destination ? distanceKm(point, destination) : Infinity;
      return { ...spot, _distanceKm: Math.min(routeDist, destDist) };
    })
    .filter((s) => s._distanceKm <= bufferKm)
    .sort((a, b) => a._distanceKm - b._distanceKm);

  return { spots, loading };
}
