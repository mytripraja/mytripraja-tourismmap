import { useCallback, useState } from 'react';
import { GEOCODING_ENDPOINT, MAPTILER_KEY, TAMIL_NADU_BBOX } from '../config/mapConfig';

/**
 * Turns a raw [lng, lat] (e.g. from a map tap while pinning pickup/drop)
 * into a human-readable place label via MapTiler's reverse geocoding.
 * Falls back to raw coordinates if the lookup fails.
 * @param {[number, number]} center [lng, lat]
 */
export async function reverseGeocode(center) {
  const [lng, lat] = center;
  try {
    const url = `${GEOCODING_ENDPOINT}/${lng},${lat}.json?key=${MAPTILER_KEY}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Reverse geocoding failed (${res.status})`);
    const data = await res.json();
    return data.features?.[0]?.place_name || `Pinned location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
  } catch {
    return `Pinned location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
  }
}

/**
 * @typedef {Object} GeocodeResult
 * @property {string} placeName
 * @property {[number, number]} center - [lng, lat]
 */

/**
 * Wraps MapTiler's Geocoding API, biased/restricted to Tamil Nadu so a
 * search for "Salem" doesn't return a same-named place in another state.
 * Call `search(query)` on Enter/submit; results populate `suggestions`.
 */
export function useGeocodeSearch() {
  const [suggestions, setSuggestions] = useState(/** @type {GeocodeResult[]} */ ([]));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = useCallback(async (query) => {
    if (!query?.trim()) {
      setSuggestions([]);
      return [];
    }
    setLoading(true);
    setError(null);
    try {
      const bbox = TAMIL_NADU_BBOX.join(',');
      const url = `${GEOCODING_ENDPOINT}/${encodeURIComponent(query)}.json?key=${MAPTILER_KEY}&bbox=${bbox}&country=in&limit=6`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Geocoding request failed (${res.status})`);
      const data = await res.json();

      /** @type {GeocodeResult[]} */
      const results = (data.features || []).map((f) => ({
        placeName: f.place_name || f.text,
        center: f.center, // [lng, lat]
      }));
      setSuggestions(results);
      return results;
    } catch (err) {
      setError(err.message);
      setSuggestions([]);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return { search, suggestions, loading, error, clear: () => setSuggestions([]) };
}
