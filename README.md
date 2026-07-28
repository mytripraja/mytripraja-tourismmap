# MyTripRaja — Trip Planner (separate project)

Two apps, distinct from the ride-hailing suite (`customer-app`/`driver-app`/
`admin-app`), though they can share the same Firebase project if convenient:

| Repo | Role |
|---|---|
| `trip-planner-app/` | Customer-facing: plan a multi-day trip, get cost/route/weather/EV-charging estimates, browse recommended spots/hotels/food |
| `trip-planner-admin/` | CMS: add tourism spots (with photos + video links), hotels, food spots, and edit the fuel/transit rate assumptions |

## What it does

1. Customer enters: origin, destination, days, number of travelers, vehicle
   (Bike, Car — Petrol/Diesel/EV — or Bus/Train/Flight), EV range if
   applicable, and a budget.
2. `useTripPlan.js` orchestrates:
   - **Route** — real road route via MapTiler Directions (falling back to
     public OSRM), including alternative routes where the provider offers them.
   - **Cost** — `lib/costEngine.js` computes fuel cost (distance ÷ mileage ×
     fuel price), EV charging cost (distance × kWh/km × electricity price,
     plus an estimated number of charging stops from range), or a flat
     per-km/per-person rate for bus/train/flight — then compares the total
     against the customer's stated budget.
   - **EV charging stations** — real, live data from **Open Charge Map**
     (a free, public, crowd-sourced database), queried around several
     points sampled along the route.
   - **Weather along the route** — Open-Meteo (free, no key), sampled at
     the start, several points along the route, and the destination — not
     just a single forecast for the destination.
   - **Recommended spots** — admin-managed `tourismSpots`, filtered to
     ones actually near the route or destination (not just anywhere).
   - **Hotels & food** — admin-managed `hotels`/`foodSpots` near the
     destination.

## Firestore schema (new collections)

```
tourismSpots/{id}: { name, category, description, entryFee, openHours,
                     videoUrl, lng, lat, photos: [url] }
hotels/{id}:       { name, priceRange, rating, contactPhone, lng, lat, photos: [url] }
foodSpots/{id}:    { name, cuisine, priceRange, rating, lng, lat, photos: [url] }
config/tripRates:  { petrolPricePerLitre, dieselPricePerLitre,
                     electricityPricePerKwh, busPerKmPerPerson,
                     trainPerKmPerPerson, flightBaseFare, flightPerKmPerPerson }
```

`firestore.rules` (suite root — same file the ride-hailing apps use) has
been updated with public-read rules for all four, since trip-planner-app
has no sign-in flow at all (browsing tourism info shouldn't require an
account). Only `trip-planner-admin` (gated by the same admin custom claim
as the ride-hailing admin app) can write to them. **If you deploy this as
a genuinely separate Firebase project**, copy just the `tourismSpots`,
`hotels`, `foodSpots`, and `config` blocks into a fresh rules file there.

## Setup

```bash
cd trip-planner-app        # (or trip-planner-admin)
npm install
cp .env.example .env
```

- **MapTiler key** — same as the ride-hailing apps.
- **Open Charge Map key** (`trip-planner-app` only) — optional for light
  use, but free to register at [openchargemap.org](https://openchargemap.org/site/develop/api)
  and raises your rate limit.
- **imgbb key** (`trip-planner-admin` only) — for spot/hotel/food photos,
  same trade-off as the driver-app's document uploads (public-by-link, no
  access control).
- **Firebase config** — reuse the ride-hailing project, or point at a
  fresh one; either way enable Firestore, and Email/Password auth for
  `trip-planner-admin`'s login.

```bash
npm run dev
```

## Update: dark mode, date/time-aware planning, stops, and real bus/train/flight stations

**Dark / Light / System theme** — `hooks/useTheme.js` + `ThemeToggle.jsx`.
Defaults to following the OS setting live (switches automatically at
sunset if the phone does), with a manual override persisted in
`localStorage`. Tailwind's `darkMode: 'class'` toggles a `dark` class on
`<html>`; every component in this app has `dark:` variants.

**Stop points** — `StopPointsField.jsx` lets the customer add waypoints
along the trip (to see other tourist spots on the way); `lib/routing.js`
now takes an ordered array of points `[origin, ...stops, destination]`
instead of just two, for both MapTiler Directions and the OSRM fallback.

**Departure date/time → arrival date/time → forecast for that moment** —
the form asks when the customer is leaving; `lib/weatherForecast.js`
calculates the arrival time from the route duration and fetches the
**forecast for that specific future hour** at the destination (Open-Meteo,
free) rather than just "current weather." Forecasts are only available
~16 days out — beyond that, the panel says so plainly rather than
guessing a number that would look like a real forecast.

**Fuel stations along the route** (petrol/diesel vehicles) —
`lib/fuelStations.js` + `FuelStationList.jsx`, using free OpenStreetMap
data via Overpass. Tap a station to see whether petrol/diesel are
available; since OSM's fuel-type tags aren't consistently filled in for
Indian stations, "available" is the default when the tag is simply
missing, rather than a false "not available."

**EV charging stations, now selectable** — `ChargingStationList.jsx` taps
open to show real per-connector detail from Open Charge Map: connector
type, power in kW, and quantity — not just a name and point count.

**Bus / train / flight — a genuinely different experience, honestly scoped**
`lib/transitPlan.js` + `TransitPlanPanel.jsx`. There is no free, real,
complete API for live Indian bus/train/flight schedules or fares (IRCTC
has no public API; state/private bus operators don't either; flight
search needs a paid GDS like Amadeus/Skyscanner). So instead of
fabricating specific bus numbers, train names, or transfer counts, this:
- Finds the **real** nearest bus stop/railway station/airport at both
  ends via **Overpass** (`lib/overpass.js`, free OpenStreetMap data).
- If neither end has one nearby, shows **"No bus/train/flight option
  found"** rather than pretending a route exists.
- Shows an estimated fare (admin-configured flat rate × distance ×
  travelers) and a last-mile leg (from the arrival station/airport to the
  actual destination, estimated at a flat local-transport rate).
- Is explicit in the UI that exact schedules/operators/transfers need to
  be checked with the actual bus stand, IRCTC, or an airline — this is a
  planning aid, not a booking engine.

**Overpass usage note**: `overpass-api.de` is a free public instance
meant for light/dev use, similar in spirit to the OSRM fallback already
used elsewhere — fine for this app's traffic, but not something to hammer
at high volume without your own Overpass mirror.


- **Bus/train/flight pricing is a flat admin-configurable rate**, not a
  real ticket-price API — no free, reliable, per-route option exists for
  that. If real fares matter, that's a paid integration (e.g. a rail/flight
  aggregator API) to add later; the cost engine's shape (`calculateTripCost`)
  doesn't need to change, just the transit branch's data source.
- **Admin "video" is a pasted URL (e.g. YouTube), not a file upload** —
  there's no free raw-video-hosting equivalent to imgbb for images. If you
  need actual video hosting, that's realistically a paid service
  (Cloudinary, Mux, Bunny Stream) rather than something free to bolt on.
- **"Recommended along the way" uses a straight buffer distance to the
  route line** (10km default), not a true "would this be a reasonable
  detour" calculation (which would need a second routing call per
  candidate spot to measure actual detour time/distance) — fine for a
  first version, worth revisiting if the corridor is very winding.
- **EV charging-stop count is a simple `distance ÷ (range × 85%)` estimate**,
  not a real trip-planning algorithm (which would sequence actual charger
  locations, charging speed, and time-of-day into a proper multi-stop
  plan) — Open Charge Map gives you real stations to look at, but doesn't
  do the sequencing for you.
- **No auth in trip-planner-app** — intentional (browsing tourism info
  shouldn't need a login), but it does mean anyone can read `tourismSpots`/
  `hotels`/`foodSpots`/`config` — acceptable since none of that is
  sensitive, but worth knowing if you ever add something to those
  collections that shouldn't be public.
