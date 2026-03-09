import { useState, useEffect, useCallback } from 'react';
import { Bus } from '../types/bus';
import { busApi } from '../services/busApi';

export const useBusTracking = (busId: string | null) => {
  const [bus, setBus] = useState<Bus | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBusDetails = useCallback(async () => {
    if (!busId) return;

    setLoading(true);
    setError(null);

    try {
      const busData = await busApi.getBusById(busId);
      if (busData) {
        setBus(busData);
      } else {
        setError('Bus not found');
      }
    } catch (err) {
      setError('Failed to fetch bus details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [busId]);

  const updateBusLocation = useCallback(async () => {
    if (!busId) return;

    try {
      const location = await busApi.getBusLocation(busId);
      if (location && bus) {
        setBus(prevBus =>
          prevBus ? { ...prevBus, currentLocation: location } : null
        );
      }
    } catch (err) {
      console.error('Failed to update bus location:', err);
    }
  }, [busId, bus]);

  useEffect(() => {
    fetchBusDetails();
  }, [fetchBusDetails]);

  useEffect(() => {
    if (!busId || !bus) return;

    const interval = setInterval(() => {
      updateBusLocation();
    }, 5000);

    return () => clearInterval(interval);
  }, [busId, bus, updateBusLocation]);

  return { bus, loading, error, refetch: fetchBusDetails };
};
