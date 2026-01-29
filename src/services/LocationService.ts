import { PermissionsAndroid, Platform } from 'react-native';
import Geolocation from 'react-native-geolocation-service';

export class LocationService {
  static async requestPermission(): Promise<boolean> {
    if (Platform.OS === 'ios') {
      const auth = await Geolocation.requestAuthorization('whenInUse');
      return auth === 'granted';
    }

    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
      ]);

      return (
        granted['android.permission.ACCESS_FINE_LOCATION'] === PermissionsAndroid.RESULTS.GRANTED ||
        granted['android.permission.ACCESS_COARSE_LOCATION'] === PermissionsAndroid.RESULTS.GRANTED
      );
    }

    return false;
  }

  static getCurrentLocation(): Promise<Geolocation.GeoPosition> {
    return new Promise((resolve, reject) => {
      console.log('Attempting to fetch location with high accuracy...');
      Geolocation.getCurrentPosition(
        (position) => {
          console.log('Location success (High Accuracy):', position);
          resolve(position);
        },
        (error) => {
          console.warn('High accuracy location failed, trying balanced accuracy...', error);
          // Fallback to lower accuracy if GPS fails (common indoors)
          Geolocation.getCurrentPosition(
            (position) => {
              console.log('Location success (Balanced Accuracy):', position);
              resolve(position);
            },
            (err) => {
              console.error('All location attempts failed:', err);
              reject(err);
            },
            {
              enableHighAccuracy: false,
              timeout: 15000,
              maximumAge: 10000,
            }
          );
        },
        {
          enableHighAccuracy: true,
          timeout: 20000,
          maximumAge: 10000,
          showLocationDialog: true,
          forceRequestLocation: true,
        }
      );
    });
  }
}
