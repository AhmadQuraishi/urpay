import {LatLng} from 'react-native-maps';

type MapComponentProps = {
  onLocationChange?: (location: {pinLocation: LatLng; address: string}) => void;
  initialLocation: LatLng;
  onSearch?: (results: Array<any>) => void;
  onNextPressed?: (results: Array<any>) => void;
  onUserLocationUpdate?: (location: LatLng) => void;
};

type LocationDetailsItemType = {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  is_default: boolean;
};

export type {MapComponentProps, LocationDetailsItemType};
