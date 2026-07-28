import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import TripPlannerForm from './components/TripPlannerForm';
import RouteMap from './components/RouteMap';
import CostBreakdownPanel from './components/CostBreakdownPanel';
import ArrivalForecastPanel from './components/ArrivalForecastPanel';
import WeatherAlongRoutePanel from './components/WeatherAlongRoutePanel';
import ChargingStationList from './components/ChargingStationList';
import FuelStationList from './components/FuelStationList';
import TransitPlanPanel from './components/TransitPlanPanel';
import SpotList from './components/SpotList';
import HotelList from './components/HotelList';
import FoodSpotList from './components/FoodSpotList';
import ThemeToggle from './components/ThemeToggle';
import { useTripRates } from './hooks/useTripRates';
import { useTripPlan } from './hooks/useTripPlan';
import { useSpotsAlongRoute } from './hooks/useSpotsAlongRoute';
import { useDestinationAmenities } from './hooks/useDestinationAmenities';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { mode, setMode } = useTheme();
  const rates = useTripRates();
  const { plan, planning, error, planTrip } = useTripPlan(rates);

  const { spots } = useSpotsAlongRoute(plan?.primaryRoute?.geometry, plan?.input?.destination);
  const { hotels, foodSpots } = useDestinationAmenities(plan?.input?.destination);

  const [resetKey, setResetKey] = useState(0);

  if (!plan) {
    return (
      <div className="min-h-screen w-full bg-brand-mist p-4 dark:bg-[#0B1F1D] sm:flex sm:items-center sm:justify-center sm:p-8">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="font-serif text-2xl font-semibold text-brand-ink dark:text-brand-mist">
              MyTripRaja — Plan a Trip
            </h1>
            <ThemeToggle mode={mode} onChange={setMode} />
          </div>
          <TripPlannerForm key={resetKey} onPlan={planTrip} planning={planning} error={error} />
        </div>
      </div>
    );
  }

  const isTransit = plan.kind === 'transit';

  return (
    <div className="min-h-screen w-full bg-brand-mist p-3 dark:bg-[#0B1F1D] sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={() => setResetKey((k) => k + 1)}
          className="flex items-center gap-1.5 text-sm font-semibold text-brand-ink dark:text-brand-mist"
        >
          <ArrowLeft size={16} />
          Plan another trip
        </button>
        <ThemeToggle mode={mode} onChange={setMode} />
      </div>

      <div className="grid gap-4 sm:grid-cols-[1.2fr_1fr]">
        <RouteMap
          origin={plan.input.origin}
          destination={plan.input.destination}
          primaryRoute={plan.primaryRoute}
          alternativeRoutes={plan.alternativeRoutes}
          chargingStations={plan.chargingStations || []}
          spots={spots}
        />

        <div className="space-y-4">
          {isTransit ? (
            <TransitPlanPanel transit={plan.transit} budget={plan.input.budget} budgetComparison={plan.budgetComparison} />
          ) : (
            <CostBreakdownPanel cost={plan.cost} budgetComparison={plan.budgetComparison} budget={plan.input.budget} />
          )}

          <ArrivalForecastPanel
            departureDateTime={plan.input.departureDateTime}
            arrivalDateTime={plan.arrivalDateTime}
            forecast={plan.destinationForecast}
          />

          <WeatherAlongRoutePanel timeline={plan.weatherTimeline} />

          {!isTransit && <ChargingStationList stations={plan.chargingStations} />}
          {!isTransit && <FuelStationList stations={plan.fuelStations} />}
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <SpotList spots={spots} />
        <HotelList hotels={hotels} />
        <FoodSpotList foodSpots={foodSpots} />
      </div>
    </div>
  );
}
