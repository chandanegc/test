# Nearby Places Map App (React Native)

A React Native application that displays nearby places on a map. All logic is implemented in React Native (TypeScript) following a clean MVVM-like architecture.

## Architecture

This project follows a strict **MVVM (Model-ViewModel-Repository)** abstraction within the React Native layer using custom hooks and service layers.

### Layers

- **Model (`src/models`)**: TypeScript interfaces defining the data structures (e.g., `Place.ts`).
- **Repository (`src/services/PlacesRepository.ts`)**: Responsible for data retrieval. Provides mock location-based data for nearby places.
- **Service Layer (`src/services/LocationService.ts`)**: Manages device-specific functionality like location permissions and coordinate fetching using `react-native-geolocation-service`.
- **ViewModel / Hook (`src/hooks/useNearbyPlaces.ts`)**: The core logic layer. It coordinates between the Location Service and Places Repository, manages application state (loading, error, places), and exposes it to the UI.
- **View (`src/screens` & `src/components`)**: The presentation layer. Uses `react-native-maps` for visualization and `PlaceCallout` for interactive markers.

## Key Features

- **Pure React Native Implementation**: No custom native modules (Kotlin/Java) used for business logic.
- **Clean MVVM Separation**: Clear separation of concerns for better maintainability.
- **Async Handling**: Proper handling of asynchronous location and data fetching.
- **User Location**: Displays the user's current location on the map.
- **Interactive Markers**: Tap markers to see place name and distance.

## Setup

1. Install dependencies:
   ```sh
   npm install
   ```
2. Run on Android:
   ```sh
   npx react-native run-android
   ```
