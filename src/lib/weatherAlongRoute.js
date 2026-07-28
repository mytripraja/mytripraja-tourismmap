const CODE_LABELS = {
  0: 'Clear sky', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Overcast',
  45: 'Foggy', 48: 'Foggy',
  51: 'Light drizzle', 53: 'Drizzle', 55: 'Heavy drizzle',
  61: 'Light rain', 63: 'Rain', 65: 'Heavy rain',
  80: 'Rain showers', 81: 'Rain showers', 82: 'Violent showers',
  95: 'Thunderstorm',
};

function isRainy(code) {
  return (code >= 51 && code <= 82) || code >= 95;
}

/**
 * @param {[number, number]} point [lng, lat]
 * @param {string} label - e.g. "Start", "Midway", "Destination"
 */
async function fetchWeatherAt(point, label) {
  const [lng, lat] = point;
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,weather_code`;
    const res = await fetch(url);
    const data = await res.json();
    if (!data.current) return null;
    const code = data.current.weather_code;
    return {
      label,
      point,
      temperatureC: Math.round(data.current.temperature_2m),
      condition: CODE_LABELS[code] || 'Unknown',
      rainy: isRainy(code),
    };
  } catch {
    return null;
  }
}

/**
 * Fetches current conditions at the start, several evenly-spaced points
 * along the route, and the destination — shown as a timeline so the
 * customer can see "it'll likely be raining by the time you're halfway."
 * @param {[number, number][]} samplePoints - from routing.js's samplePointsAlongRoute
 * @param {[number, number]} start
 * @param {[number, number]} destination
 */
export async function fetchWeatherAlongRoute(samplePoints, start, destination) {
  const points = [
    { point: start, label: 'Start' },
    ...samplePoints.map((p, i) => ({ point: p, label: `Stop ${i + 1}` })),
    { point: destination, label: 'Destination' },
  ];
  const results = await Promise.all(points.map((p) => fetchWeatherAt(p.point, p.label)));
  return results.filter(Boolean);
}
