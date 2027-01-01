// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {Alert, Platform, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {PERMISSIONS, request} from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';
import Geocoder from 'react-native-geocoding';
import {useNavigation} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import _ from 'lodash';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../components/SliderModalV2/sliderModalV2';
import Env from '../../../env';

import {Button, Button_Icon} from 'urpay/components';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  addressDetails: AddressCreationDetailsPropType,
  close: () => void,
  onSubmit(values: AddressCreationSubmitValuesType): void,
};

export const Addresses_Create_Google = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const [y, setY] = React.useState(null);
  const dispatch = useDispatch();
  const mapRef = React.useRef();
  const [initialLocation, setInitialLocation] = React.useState(null);
  const [userLocation, setUserLocation] = React.useState(null);

  const [loading, setLoading] = React.useState(false);
  const [activeStep, setActiveStep] = React.useState(0);
  const modalRef = React.useRef();
  const {t} = useTranslation();
  const StackNavigation = createStackNavigator();

  React.useEffect(() => {
    if (props.isOpen) {
      modalRef.current.open('top');
      requestLocationPermission();
    } else {
      modalRef.current.close();
    }

    // getCities();
  }, [props.isOpen]);

  const requestLocationPermission = async () => {
    try {
      if (Platform.OS === 'ios') {
        let response = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        if (response === 'granted') {
          locateCurrentPosition();
        }
      } else {
        let response = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
        if (response === 'granted') {
          locateCurrentPosition();
        }
      }
    } catch (error) {}
  };

  const locateCurrentPosition = () => {
    let initialPosition;
    Geolocation.getCurrentPosition(
      (position) => {
        initialPosition = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: 0.025,
          longitudeDelta: 0.025,
        };
        setY(initialPosition);
        setInitialLocation(initialPosition);
      },
      (error) => Alert.alert(error.message),
      {enableHighAccuracy: true, timeout: 10000, maximumAge: 10000}
    );
  };

  const onSubmitNationalAddress = async () => {
    setLoading(true);
    try {
      const address = await setUserAddress(y.latitude, y.longitude);
      if (!address.locality) {
        dispatch(SetToast(t('profile.messages.address-not-found'), 'danger'));
        setLoading(false);
        return;
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);
    }
  };

  const setUserAddress = async (lat, lng) => {
    let location = {};
    return new Promise(async (resolve, reject) => {
      try {
        await Geocoder.init(Env.USER_LOCATION, {
          language: 'en',
        });
        const address = await Geocoder.from(lat, lng);
        if (address && address.results?.length) {
          address.results[0]?.address_components?.forEach((elm) => {
            if (elm?.types?.indexOf('street_number') > -1) {
              location.street_number = elm?.long_name;
            } else if (elm?.types?.indexOf('sublocality') > -1) {
              location.sublocality = elm?.long_name;
            } else if (elm?.types?.indexOf('country') > -1) {
              location.country = elm?.long_name;
            } else if (elm?.types?.indexOf('postal_code') > -1) {
              location.postal_code = elm?.long_name;
            } else if (elm?.types?.indexOf('route') > -1) {
              location.route = elm?.long_name;
            } else if (elm?.types?.indexOf('locality') > -1) {
              location.locality = elm?.long_name;
            }
          });
          setUserLocation(location);
          openForm(location);
          resolve(location);
        } else {
          dispatch(SetToast(t('profile.messages.address-not-found'), 'danger'));
          reject('');
        }
      } catch (e) {
        console.error('setUserAddress', e);
        reject(e);
      }
    });
  };

  const handleChangeLocation = (x) => {
    setY(x);
  };
  const openForm = (location) => {
    props?.closeSuccess?.();
    props?.close?.();
    navigation.navigate('ADDRESS-UPDATE-FORM', {
      userLocation: location,
      close: close,
    });
  };
  const close = () => {
    modalRef?.current?.close();
    props?.closeSuccess?.();
    props?.refresh?.();
    props?.close?.();
    setActiveStep(0);
  };
  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.99a99223-fb72-4a47-a2be-a33bf913f52f')}
      ref={modalRef}
      onClose={props.close}
      closeClickOutSide={true}
      avoidKeyboard={true}
      withPaddingBottom={false}
      scrollEnabled={false}
      autoCalculateHeight={true}
      style={{backgroundColor: AppStylesV2.background_light}}>
      <SliderModalTitle
        {...getTestId('SliderModalTitle.0e3ab3ef-2960-45a9-b368-4f729bbf58b0')}
        title={t('profile.nationalAddress')}
      />
      <View {...getTestId('View.b07fc791-13d2-4fbf-94c0-16757c6714b3')}>
        <View
          {...getTestId('View.636a7fb2-5d1e-4df5-b15c-1586f7d2dcd4')}
          style={{
            height: Util.Functions.GetDeviceDimensions().height * 0.835,
          }}>
          {y && (
            <MapView
              {...getTestId('MapView.e4db3ec5-838a-4104-99e3-d0d1c2b278ef')}
              ref={mapRef}
              provider={PROVIDER_GOOGLE}
              showsMyLocationButton={false}
              //initialRegion={{latitude:37.78825,longitude:-122.4324,latitudeDelta:0.0922,longitudeDelta:0.0421}}
              // region={y}
              initialRegion={initialLocation}
              showsUserLocation={true}
              onRegionChange={_.debounce(handleChangeLocation, 200, {
                leading: true,
                trailing: false,
              })}
              isFullPage={true}
              style={{
                width: '100%',
                height: '100%',
                // zIndex:1,
                //paddingTop: 40,
                // marginBottom: 12,
                // position:'absolute',
                //bottom:0,
              }}>
              {y ? (
                <Marker
                  {...getTestId('Marker.74d7a9a9-2c72-4c9a-8166-8f867754dcd3')}
                  key={`key_${y.latitude}_${y.longitude}`}
                  coordinate={y}
                />
              ) : (
                <></>
              )}
            </MapView>
          )}
          <Button_Icon
            icon={'MapIcon'}
            color={AppStylesV2.content_heading}
            style={{
              position: 'absolute',
              top: '75%',
              left: '80%',
              borderRadius: 50,
              alignSelf: 'center',
            }}
            size={80}
            onPress={() => {
              mapRef?.current?.animateToRegion?.(initialLocation, 250);
              setY(initialLocation);
            }}
          />
        </View>
        <Button
          style={{
            position: 'absolute',
            top: '90%',
            width: '80%',
            alignSelf: 'center',
          }}
          label={t('general.done')}
          loading={loading}
          disabled={loading}
          action={onSubmitNationalAddress}
        />
      </View>
    </SliderModalV2>
  );
};
