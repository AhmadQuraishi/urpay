// @flow

import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {
  AppState,
  Linking,
  Modal,
  PermissionsAndroid,
  Platform,
  StatusBar,
  View,
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import {PERMISSIONS, check, request} from 'react-native-permissions';
import {useDispatch, useSelector} from 'react-redux';
import getTestId from 'urpay/utils/getTestId';
import API from '../../api';

import AsyncStorage from '@react-native-async-storage/async-storage';
import {getDistance} from 'geolib';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import ButtonV2 from '../../components/ButtonV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import TextV2 from '../../components/TextV2';
import {getFoodPickupArriveMinimumDistance} from 'urpay/redux/redux.selectors';
import {AppHeader} from '../../components/AppHeaderV2';
import LocationView from '../../assets/img/LocationView.svg';

import {updateLocation} from 'urpay/utils/updateLocation';
import {useTheme} from 'src/Theme/useTheme';
export const GeolocationPage = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [branchLocation, setBranchLocation] = React.useState({});
  const appState = React.useRef(AppState.currentState);
  const customer_arrive_minimum_distance = useSelector(
    getFoodPickupArriveMinimumDistance
  );
  const [currentLocation, setCurrentLocation] = React.useState({});
  React.useEffect(() => {
    checkLocationPermission();
  }, []);

  React.useEffect(() => {
    const appStateSubscription = AppState.addEventListener(
      'change',
      _handleAppStateChange
    );

    return () => {
      // AppState.removeEventListener('change', _handleAppStateChange);
      appStateSubscription.remove();
    };
  }, []);

  const _handleAppStateChange = async (nextAppState) => {
    if (
      appState?.current?.match(/inactive|background/) &&
      nextAppState === 'active'
    ) {
      checkLocationPermission();
    }
    appState.current = nextAppState;
  };

  const enableLocation = async () => {
    if (Util.Functions.IsIOS() === true) {
      Linking.openSettings();
    } else {
      const permissionResult: boolean = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
    }
    // checkLocationPermission();
  };

  const getRestaurantLocation = async (currentLat, currentLong) => {
    let locations = await AsyncStorage.getItem(
      Util.Constants.ASYNC_STORAGE_KEYS.RESTAURANT_LOCATION
    );
    if (locations) {
      locations = JSON.parse(locations);

      let distance = getDistance(
        {
          latitude: currentLat,
          longitude: currentLong,
        },
        {
          latitude: locations.locationX,
          longitude: locations.locationY,
        }
      );

      distance = (distance / 1000)?.toFixed(1);
      let dis = '' + distance;
      if (customer_arrive_minimum_distance >= parseFloat(dis)) {
        arriving(locations.orderId);
      } else {
        return Promise.resolve(false);
      }
    }
  };

  const arriving = async (orderId) => {
    try {
      const config = await API.API_Calls.FoodPickup.isArriving({
        orderId: orderId.toString(),
      });
      if (config.withError === true) {
        dispatch(SetToast(API.getErrorMessage(config.errorCode), 'danger'));
      } else {
      }
    } catch (e) {
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const checkLocationPermission = async () => {
    try {
      if (Platform.OS === 'ios') {
        const response = await Promise.all([
          request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE),
          request(PERMISSIONS.IOS.LOCATION_ALWAYS),
        ]);

        if (response[0] === 'granted' || response[1] === 'granted') {
          locateCurrentPosition();
          setIsModalOpen(false);
        } else {
          setIsModalOpen(true);
        }
      } else {
        const response = await check(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
        if (response === 'granted') {
          console.info('location: granted');
          locateCurrentPosition();
          setIsModalOpen(false);
        } else if (response === 'denied') {
          console.info('location: denied');
          setIsModalOpen(true);
        } else if (response === 'blocked') {
          console.info('location: blocked');
          setIsModalOpen(true);
        }
      }
    } catch (error) {}
  };

  const locateCurrentPosition = () => {
    // Geolocation.requestAuthorization('whenInUse');
    Geolocation.watchPosition(
      async (position) => {
        const {latitude, longitude} = position.coords;
        if (!latitude || !longitude || isNaN(latitude) || isNaN(longitude))
          return;
        updateLocation(dispatch, position.coords);
        // mmkvStorage.set(STORAGE_LOCATION, JSON.stringify(position.coords));

        await getRestaurantLocation(latitude, longitude);
      },
      (error) => {
        if (error?.code === 5 && Platform.OS === 'android') {
          // return Linking.openSettings();
        }
      },
      {
        enableHighAccuracy: false,
        timeout: 5000,
        maximumAge: 0,
        distanceFilter: 250,
      }
    );
  };

  return (
    <Modal
      {...getTestId('Modal.80c9830c-b231-4e0c-b4eb-d1ed687cacd0')}
      visible={isModalOpen}>
      <View
        {...getTestId('View.983e056c-79ff-4fc1-920c-ac4b7c29ea47')}
        style={{
          backgroundColor: AppStylesV2.background_default,
          flex: 1,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <AppHeader
          headerText={t('Location.Header')}
          style={{paddingTop: StatusBar.currentHeight}}
        />
        <PageSpace
          {...getTestId('PageSpace.57fa1f3d-6604-406d-944c-cb7d384d07b3')}
          size={60}
        />
        <View
          {...getTestId('View.b0d0ffe6-1807-4d11-9045-5c3ff374f813')}
          style={{
            width: '100%',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <PageSpace
            {...getTestId('PageSpace.589ab5a6-3fc1-4457-a67a-f1018e871cc3')}
            size={20}
          />
          <LocationView
            {...getTestId('LocationView.194e454d-cd39-49db-97fd-3fb629041c20')}
            width={205}
            height={220}
          />
        </View>
        <PageSpace
          {...getTestId('PageSpace.8944144c-fbd4-4756-a645-600179853fe3')}
          size={30}
        />
        <TextV2
          {...getTestId('TextV2.6b938784-8ba5-4536-a881-85074e53e6ea')}
          align={'center'}
          size={24}>
          {t('Location.Title')}
        </TextV2>
        <PageSpace
          {...getTestId('PageSpace.6b58094e-f67b-4b30-ae2b-c91bdb637e3b')}
        />
        <View
          {...getTestId('View.072603d0-6d01-4ed7-8af4-54e5e9936e9f')}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            paddingHorizontal: 25,
          }}>
          <TextV2
            {...getTestId('TextV2.c30032a2-d6fb-4c80-9664-9c2c01eb797a')}
            align={'center'}
            weight={'light'}
            size={16}
            color={AppStylesV2.content_paragraph}>
            {t('Location.Description')}
          </TextV2>
        </View>
        <PageSpace
          {...getTestId('PageSpace.d26f754c-26d1-45d6-83de-0b351c1ffb38')}
          size={100}
        />
        <ButtonV2
          {...getTestId('ButtonV2.56dab251-2b70-4fd3-af92-98cdaa7f48e1')}
          label={t('enableLocation.enableLocation')}
          action={enableLocation}
        />
      </View>
    </Modal>
  );
};
