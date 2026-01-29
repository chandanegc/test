import { Place } from '../models/Place';

export class PlacesRepository {
  async getNearbyPlaces(lat: number, lng: number): Promise<Place[]> {
    // Mock data as per requirements
    // In a real app, this would be an API call
    return [
      { id: '1', name: 'Central Park', latitude: lat + 0.01, longitude: lng + 0.01, distance: 1.2 },
      { id: '2', name: 'Coffee Shop', latitude: lat - 0.01, longitude: lng + 0.005, distance: 0.8 },
      { id: '3', name: 'Library', latitude: lat + 0.005, longitude: lng - 0.01, distance: 1.5 },
      { id: '4', name: 'Gym', latitude: lat - 0.008, longitude: lng - 0.008, distance: 0.5 },
      { id: '5', name: 'Supermarket', latitude: lat + 0.015, longitude: lng - 0.005, distance: 2.0 },
    ];
  }
}
