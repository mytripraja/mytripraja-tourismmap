import Map, { Marker, Source, Layer } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import { MapPin, Navigation, Zap, Landmark } from 'lucide-react';
import { MAP_STYLE_URL, ROUTE_COLORS, BRAND } from '../config/mapConfig';

/**
 * @param {{
 *   origin: [number, number],
 *   destination: [number, number],
 *   primaryRoute: { geometry: GeoJSON.LineString },
 *   alternativeRoutes: { geometry: GeoJSON.LineString }[],
 *   chargingStations: any[],
 *   spots: any[],
 * }} props
 */
export default function RouteMap({ origin, destination, primaryRoute, alternativeRoutes, chargingStations, spots }) {
  const allRoutes = [primaryRoute, ...alternativeRoutes];
  const centerLng = (origin[0] + destination[0]) / 2;
  const centerLat = (origin[1] + destination[1]) / 2;

  return (
    <div className="h-80 w-full overflow-hidden rounded-2xl border border-black/5 dark:border-white/10 sm:h-full">
      <Map
        initialViewState={{ longitude: centerLng, latitude: centerLat, zoom: 7 }}
        mapStyle={MAP_STYLE_URL}
        style={{ width: '100%', height: '100%' }}
      >
        {allRoutes.map((route, i) => (
          <Source key={i} id={`route-${i}`} type="geojson" data={{ type: 'Feature', geometry: route.geometry, properties: {} }}>
            <Layer
              id={`route-line-${i}`}
              type="line"
              paint={{ 'line-color': ROUTE_COLORS[i], 'line-width': i === 0 ? 5 : 3, 'line-opacity': i === 0 ? 0.9 : 0.5 }}
            />
          </Source>
        ))}

        <Marker longitude={origin[0]} latitude={origin[1]} anchor="center">
          <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-brand-ink shadow-lg">
            <MapPin size={13} className="text-white" />
          </div>
        </Marker>

        <Marker longitude={destination[0]} latitude={destination[1]} anchor="center">
          <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-brand-marigoldDeep shadow-lg">
            <Navigation size={13} className="text-white" />
          </div>
        </Marker>

        {chargingStations.map((s) => (
          <Marker key={s.id} longitude={s.center[0]} latitude={s.center[1]} anchor="center">
            <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-brand-sage shadow" title={s.name}>
              <Zap size={11} className="text-white" />
            </div>
          </Marker>
        ))}

        {spots.map((s) => (
          <Marker key={s.id} longitude={s.lng} latitude={s.lat} anchor="center">
            <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-brand-sky shadow" title={s.name}>
              <Landmark size={11} className="text-white" />
            </div>
          </Marker>
        ))}
      </Map>
    </div>
  );
}
