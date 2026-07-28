import { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';
import { distanceKm } from '../lib/geo';

/**
 * Admin-managed hotels/foodSpots collections, filtered to whichever are
 * actually near the trip's destination.
 * @param {[number, number] | null} destination [lng, lat]
 * @param {number} radiusKm
 */
export function useDestinationAmenities(destination, radiusKm = 15) {
  const [hotels, setHotels] = useState([]);
  const [foodSpots, setFoodSpots] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDocs(collection(db, 'hotels')), getDocs(collection(db, 'foodSpots'))]).then(
      ([hotelSnap, foodSnap]) => {
        setHotels(hotelSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setFoodSpots(foodSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setLoading(false);
      }
    );
  }, []);

  if (!destination) return { hotels: [], foodSpots: [], loading };

  const nearbyHotels = hotels
    .map((h) => ({ ...h, _distanceKm: distanceKm(destination, [h.lng, h.lat]) }))
    .filter((h) => h._distanceKm <= radiusKm)
    .sort((a, b) => a._distanceKm - b._distanceKm);

  const nearbyFood = foodSpots
    .map((f) => ({ ...f, _distanceKm: distanceKm(destination, [f.lng, f.lat]) }))
    .filter((f) => f._distanceKm <= radiusKm)
    .sort((a, b) => a._distanceKm - b._distanceKm);

  return { hotels: nearbyHotels, foodSpots: nearbyFood, loading };
}
