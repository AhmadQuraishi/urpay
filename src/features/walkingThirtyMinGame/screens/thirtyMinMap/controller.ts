// @flow

import * as React from 'react';
import {Linking} from 'react-native';
import {useSelector} from 'react-redux';
import {getUserLatitude, getUserLongitude} from 'urpay/redux/redux.selectors';
import {useNavigation} from '@react-navigation/core';
import {Animated} from 'react-native';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {getDistance} from 'geolib';
import Config from '../../utils/config';
import {MarkerType} from '../../utils/proxyConfig';

export const useController = () => {
  const [markers, setMarkers] = React.useState<MarkerType[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedMarker, setSelectedMarker] = React.useState<MarkerType | null>(
    null
  );

  const navigation = useNavigation();
  const mapRef = React.useRef();
  const userLocationLat = useSelector(getUserLatitude);
  const userLocationLong = useSelector(getUserLongitude);
  const slideAnim = React.useRef(new Animated.Value(300)).current;
  const slideAnimFindMe = React.useRef(new Animated.Value(50)).current;

  const isMarkerPressing = React.useRef(false);

  const initialRegion = React.useMemo(
    () => ({
      latitude: userLocationLat,
      longitude: userLocationLong,
      latitudeDelta: 0.15,
      longitudeDelta: 0.15,
    }),
    [userLocationLat, userLocationLong]
  );

  const showCard = () => {
    Animated.timing(slideAnimFindMe, {
      toValue: -32,
      duration: 300,
      useNativeDriver: true,
    }).start();

    Animated.timing(slideAnim, {
      toValue: -64,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const hideCard = () => {
    Animated.timing(slideAnimFindMe, {
      toValue: 50,
      duration: 300,
      useNativeDriver: true,
    }).start();

    Animated.timing(slideAnim, {
      toValue: 150,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  React.useEffect(() => {
    fetchMarkers();
  }, []);

  const fetchMarkers = () => {
    setTimeout(() => {
      const pins = Config.getInstance().getConfig();
      if (typeof pins.locations === 'object') {
        setMarkers(pins.locations);
        setLoading(false);
      }
    }, 1000);
  };

  const openInGoogleMaps = (
    latitude: any,
    longitude: any,
    label = 'Location'
  ) => {
    const labelEncoded = encodeURIComponent(label);
    const url = `comgooglemaps://?q=${latitude},${longitude}(${labelEncoded})&zoom=14`;

    // const url = Platform.select({
    //   ios: `http://maps.apple.com/?q=${labelEncoded}&ll=${latitude},${longitude}`,
    //   android: `geo:${latitude},${longitude}?q=${latitude},${longitude}(${labelEncoded})`,
    // });

    Linking.canOpenURL(url)
      .then((supported) => {
        if (supported) {
          return Linking.openURL(url);
        } else {
          const webUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
          return Linking.openURL(webUrl);
        }
      })
      .catch((err) => {
        console.error('Error opening map app', err);
        Linking.openURL(
          `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
        );
      });
  };

  const goBack = () => {
    navigation.goBack();
  };

  const close = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  };

  const handleOnPinClick = React.useCallback((marker) => {
    isMarkerPressing.current = true;

    setSelectedMarker(marker);

    showCard();

    setTimeout(() => {
      isMarkerPressing.current = false;
    }, 200);
  }, []);

  const handleOnFindMeClick = React.useCallback(() => {
    mapRef.current?.animateToRegion(
      {
        latitude: userLocationLat,
        longitude: userLocationLong,
        latitudeDelta: 0.015,
        longitudeDelta: 0.015,
      },
      1000
    );
  }, [userLocationLat, userLocationLong]);

  const handleOnMapClick = () => {
    if (isMarkerPressing.current) {
      return;
    }
    hideCard();
  };

  const getEstimatedDistance = ({lat, long}) => {
    let distance = getDistance(
      {
        latitude: userLocationLat,
        longitude: userLocationLong,
      },
      {
        latitude: lat,
        longitude: long,
      }
    );
    return distance ? ((distance / 1000) * 1.3)?.toFixed?.(0) : 0;
  };

  const getEstimatedDrivingTime = ({lat, long}) => {
    const drivingSpeedKmh = 40;
    const distanceKm = Number(getEstimatedDistance({lat, long}) || 0);
    const estimatedTimeMinutes = (distanceKm / drivingSpeedKmh) * 60;

    return Math.round(estimatedTimeMinutes);
  };

  return {
    markers,
    loading,
    selectedMarker,
    mapRef,
    initialRegion,
    slideAnim,
    slideAnimFindMe,
    openInGoogleMaps,
    goBack,
    close,
    handleOnPinClick,
    handleOnFindMeClick,
    handleOnMapClick,
    getEstimatedDistance,
    getEstimatedDrivingTime,
  };
};
