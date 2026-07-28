export const MAPTILER_KEY = import.meta.env.VITE_MAPTILER_KEY;
export const OPENCHARGEMAP_KEY = import.meta.env.VITE_OPENCHARGEMAP_KEY;

export const MAP_STYLE_URL = `https://api.maptiler.com/maps/streets-v4/style.json?key=${MAPTILER_KEY}`;
export const GEOCODING_ENDPOINT = 'https://api.maptiler.com/geocoding';
export const DIRECTIONS_ENDPOINT = 'https://api.maptiler.com/directions';

export const TAMIL_NADU_BBOX = [76.2, 8.0, 80.4, 13.6];

export const DEFAULT_VIEWPORT = {
  longitude: 77.8951,
  latitude: 11.3861,
  zoom: 7,
  pitch: 0,
  bearing: 0,
};

export const BRAND = {
  ink: '#0E2E2B',
  marigold: '#F3A537',
  marigoldDeep: '#D68A1F',
  vermilion: '#C13F2E',
  sage: '#6B8F71',
  sky: '#3E7C8C',
  mist: '#FAF6EF',
  slate: '#44524E',
};

export const ROUTE_COLORS = [BRAND.marigold, BRAND.sky, BRAND.sage]; // primary route + up to 2 alternatives
