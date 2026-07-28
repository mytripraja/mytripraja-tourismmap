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
 * Open-Meteo's free forecast endpoint only covers ~16 days ahead — for
 * trips booked further out, this returns `available: false` rather than
 * guessing, since a fabricated "typical weather" number would look like
 * a real forecast and mislead the customer.
 *
 * @param {[number, number]} point [lng, lat]
 * @param {Date} targetDateTime
 */
export async function fetchForecastAt(point, targetDateTime) {
  const [lng, lat] = point;
  const now = new Date();
  const daysFromNow = (targetDateTime - now) / (1000 * 60 * 60 * 24);

  if (daysFromNow < 0) return { available: false, reason: 'That date/time is in the past.' };
  if (daysFromNow > 16) return { available: false, reason: 'Forecasts are only available up to 16 days ahead — check back closer to your trip.' };

  const dateStr = targetDateTime.toISOString().slice(0, 10);
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&hourly=temperature_2m,weather_code,precipitation_probability&start_date=${dateStr}&end_date=${dateStr}&timezone=auto`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    if (!data.hourly?.time) return { available: false, reason: 'Forecast unavailable for this location.' };

    const targetHour = targetDateTime.getHours();
    let idx = data.hourly.time.findIndex((t) => new Date(t).getHours() === targetHour);
    if (idx === -1) idx = 0;

    const code = data.hourly.weather_code[idx];
    return {
      available: true,
      temperatureC: Math.round(data.hourly.temperature_2m[idx]),
      condition: CODE_LABELS[code] || 'Unknown',
      rainProbability: data.hourly.precipitation_probability?.[idx] ?? null,
      rainy: isRainy(code),
    };
  } catch (err) {
    return { available: false, reason: err.message };
  }
}

/** @param {Date} departure @param {number} durationMinutes */
export function calculateArrival(departure, durationMinutes) {
  return new Date(departure.getTime() + durationMinutes * 60_000);
}
