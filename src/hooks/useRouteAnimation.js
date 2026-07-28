import { useState, useRef, useCallback, useEffect } from 'react';

/**
 * Interpolates a position along a GeoJSON LineString geometry.
 * @param {number[][]} coords - Array of [lng, lat] pairs
 * @param {number} t - Progress 0..1
 * @returns {{ position: [number, number], bearing: number }}
 */
function interpolateAlongRoute(coords, t) {
  if (!coords || coords.length < 2) return { position: coords?.[0] || [0, 0], bearing: 0 };

  // Calculate cumulative distances
  const distances = [0];
  for (let i = 1; i < coords.length; i++) {
    const dx = coords[i][0] - coords[i - 1][0];
    const dy = coords[i][1] - coords[i - 1][1];
    distances.push(distances[i - 1] + Math.sqrt(dx * dx + dy * dy));
  }
  const totalDist = distances[distances.length - 1];
  const targetDist = t * totalDist;

  // Find segment
  let segIdx = 0;
  for (let i = 1; i < distances.length; i++) {
    if (distances[i] >= targetDist) {
      segIdx = i - 1;
      break;
    }
    segIdx = i - 1;
  }

  const segStart = distances[segIdx];
  const segEnd = distances[segIdx + 1] || distances[segIdx];
  const segLen = segEnd - segStart;
  const segT = segLen > 0 ? (targetDist - segStart) / segLen : 0;

  const p0 = coords[segIdx];
  const p1 = coords[segIdx + 1] || coords[segIdx];

  const lng = p0[0] + (p1[0] - p0[0]) * segT;
  const lat = p0[1] + (p1[1] - p0[1]) * segT;

  // Calculate bearing (angle in degrees, 0 = north, clockwise)
  const dLng = p1[0] - p0[0];
  const dLat = p1[1] - p0[1];
  const bearing = (Math.atan2(dLng, dLat) * 180) / Math.PI;

  return { position: [lng, lat], bearing };
}

/**
 * Custom hook for animating a vehicle along a route.
 *
 * @param {object|null} routeGeometry - GeoJSON LineString geometry { coordinates: [[lng,lat],...] }
 * @param {object} options
 * @param {number} [options.durationMs=20000] - Full animation duration at 1x speed
 */
export function useRouteAnimation(routeGeometry, { durationMs = 20000 } = {}) {
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [currentPosition, setCurrentPosition] = useState(null);
  const [currentBearing, setCurrentBearing] = useState(0);

  const rafRef = useRef(null);
  const startTimeRef = useRef(null);
  const pausedAtRef = useRef(0); // progress value when paused

  const coords = routeGeometry?.coordinates;

  const animate = useCallback(
    (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = (timestamp - startTimeRef.current) * speed;
      const rawProgress = pausedAtRef.current + elapsed / durationMs;
      const t = Math.min(rawProgress, 1);

      setProgress(t);

      if (coords) {
        const { position, bearing } = interpolateAlongRoute(coords, t);
        setCurrentPosition(position);
        setCurrentBearing(bearing);
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setIsPlaying(false);
      }
    },
    [coords, durationMs, speed]
  );

  const startAnimation = useCallback(() => {
    if (!coords || coords.length < 2) return;
    setIsPlaying(true);
    startTimeRef.current = null;
    rafRef.current = requestAnimationFrame(animate);
  }, [coords, animate]);

  const pauseAnimation = useCallback(() => {
    setIsPlaying(false);
    pausedAtRef.current = progress;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, [progress]);

  const resetAnimation = useCallback(() => {
    setIsPlaying(false);
    pausedAtRef.current = 0;
    setProgress(0);
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    startTimeRef.current = null;
    if (coords) {
      setCurrentPosition(coords[0]);
      setCurrentBearing(0);
    }
  }, [coords]);

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      pauseAnimation();
    } else {
      if (progress >= 1) {
        // Restart from beginning
        pausedAtRef.current = 0;
        setProgress(0);
      }
      startAnimation();
    }
  }, [isPlaying, progress, pauseAnimation, startAnimation]);

  const changeSpeed = useCallback(
    (newSpeed) => {
      const wasPlaying = isPlaying;
      if (wasPlaying) pauseAnimation();
      setSpeed(newSpeed);
      // Restart if was playing
      if (wasPlaying) {
        // Need to use timeout to let state settle
        setTimeout(() => {
          startTimeRef.current = null;
          rafRef.current = requestAnimationFrame((ts) => {
            startTimeRef.current = ts;
            const animFn = (timestamp) => {
              if (!startTimeRef.current) startTimeRef.current = timestamp;
              const elapsed = (timestamp - startTimeRef.current) * newSpeed;
              const rawP = pausedAtRef.current + elapsed / durationMs;
              const tVal = Math.min(rawP, 1);
              setProgress(tVal);
              if (coords) {
                const { position, bearing } = interpolateAlongRoute(coords, tVal);
                setCurrentPosition(position);
                setCurrentBearing(bearing);
              }
              if (tVal < 1) {
                rafRef.current = requestAnimationFrame(animFn);
              } else {
                setIsPlaying(false);
              }
            };
            animFn(ts);
          });
          setIsPlaying(true);
        }, 0);
      }
    },
    [isPlaying, pauseAnimation, coords, durationMs]
  );

  // Initialize position on geometry change
  useEffect(() => {
    if (coords && coords.length > 0) {
      setCurrentPosition(coords[0]);
      setCurrentBearing(0);
      pausedAtRef.current = 0;
      setProgress(0);
    }
  }, [coords]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return {
    progress,
    isPlaying,
    speed,
    currentPosition,
    currentBearing,
    startAnimation,
    pauseAnimation,
    resetAnimation,
    togglePlayPause,
    changeSpeed,
    isComplete: progress >= 1,
  };
}
