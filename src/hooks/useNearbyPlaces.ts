import { useState, useCallback } from 'react';
import { Place } from '../models/Place';
import { LocationService } from '../services/LocationService';
import { PlacesRepository } from '../services/PlacesRepository';

const placesRepository = new PlacesRepository();

export const useNearbyPlaces = () => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [currentLocation, setCurrentLocation] = useState<{ latitude: number, longitude: number } | null>(null);

  const fetchPlaces = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const isPermissionGranted = await LocationService.requestPermission();
      if (!isPermissionGranted) {
        setError('Location permission denied');
        setLoading(false);
        return;
      }

      console.log('Fetching position...');
      const position = await LocationService.getCurrentLocation();
      console.log('Position fetched:', position);
      const { latitude, longitude } = position.coords;
      setCurrentLocation({ latitude, longitude });

      const data = await placesRepository.getNearbyPlaces(latitude, longitude);
      setPlaces(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching places');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    places,
    loading,
    error,
    fetchPlaces,
    currentLocation,
  };
};
