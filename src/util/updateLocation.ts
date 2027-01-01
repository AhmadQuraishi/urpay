import {mmkvStorage} from 'urpay/hooks';
import API from '../api';
import {setUserAddress, setUserLocation} from 'urpay/redux/redux.actions';
import {Dispatch} from 'redux';
import {crashlyticsLogs} from './crashlytics';

interface UserLocation {
  accuracy: number;
  altitude: number;
  altitudeAccuracy: number;
  heading: number;
  latitude: number;
  longitude: number;
  speed: number;
}

export const STORAGE_LOCATION = 'STORAGE_LOCATION';

const isValidLocation = (location: UserLocation): boolean => {
  return (
    typeof location.latitude === 'number' &&
    typeof location.longitude === 'number'
  );
};

export const updateLocation = (
  dispatch: Dispatch,
  location?: UserLocation
): void => {
  let userLocation: UserLocation | null = null;
  try {
    if (location && isValidLocation(location)) {
      // If location is provided and valid, use it and save it to storage
      userLocation = location;
      mmkvStorage.set(STORAGE_LOCATION, JSON.stringify(userLocation));
    } else {
      // Otherwise, fetch the location from storage
      const storedLocationString = mmkvStorage.getString(STORAGE_LOCATION);
      if (!storedLocationString) return;
      const storedLocation: UserLocation = JSON.parse(storedLocationString);
      userLocation = storedLocation;
    }

    dispatch(
      setUserAddress({
        locationX: userLocation.latitude,
        locationY: userLocation.longitude,
      })
    );

    dispatch(
      setUserLocation({
        lat: userLocation.latitude,
        long: userLocation.longitude,
      })
    );

    API.setHeaderData({
      lat: userLocation.latitude,
      long: userLocation.longitude,
      fpLong: API.headerData?.fpLong
        ? API.headerData.fpLong
        : userLocation.longitude,
      fpLat: API.headerData?.fpLat
        ? API.headerData.fpLat
        : userLocation.latitude,
    });
  } catch (error) {
    crashlyticsLogs(error);
  }
};
