import getTestId from 'src/util/getTestId';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import _ from 'lodash';
import React, { useCallback, useRef, useState } from 'react';
import { Alert, Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PERMISSIONS, request } from 'react-native-permissions';
import Geolocation from 'react-native-geolocation-service';
import Geocoder from 'react-native-geocoding';
import Env from 'urpay/env';
import { SetToast } from 'src/redux/redux.actions';
import { useDispatch } from 'react-redux';
import { MultiStepFlowContext } from 'src/components';
import { useTranslation } from 'react-i18next';
import { Loader } from 'src/components/Loader';
import { AppHeader } from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';

export default function (props) {
  const mapRef = useRef();
  const [initialLocation, setInitialLocation] = React.useState(null);
  const [y, setY] = useState<{ latitude: any; longitude: any }>();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);

  React.useEffect(() => {
    requestLocationPermission();
  }, []);

  const locateCurrentPosition = useCallback(() => {
    Geolocation.getCurrentPosition(
      (position) => {
        const initialPosition = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: 0.025,
          longitudeDelta: 0.025,
        };
        setY(initialPosition);
        setInitialLocation(initialPosition);
      },
      (error) => Alert.alert(error.message),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 10000 }
    );
  }, []);
  const requestLocationPermission = useCallback(async () => {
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
  }, [locateCurrentPosition]);

  const setUserAddress = useCallback(
    async (lat, lng) => {
      let location: any = {};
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
            multiStepContext?.setValues({ location });
            multiStepContext?.setActiveStep(0);
            resolve(location);
          } else {
            dispatch(
              SetToast(t('profile.messages.address-not-found'), 'danger')
            );
            reject('');
          }
        } catch (e) {
          reject(e);
        }
      });
    },
    [dispatch, multiStepContext, t]
  );

  const onSubmitNationalAddress = useCallback(async () => {
    setLoading(true);
    try {
      const address = await setUserAddress(y?.latitude, y?.longitude);
      if (!address?.locality) {
        dispatch(SetToast(t('profile.messages.address-not-found'), 'danger'));
        setLoading(false);
        return;
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);
    }
  }, [dispatch, setUserAddress, t, y?.latitude, y?.longitude]);

  return (
    <>
      <SafeAreaView
        {...getTestId('SafeAreaView.8d407d6d-fa27-4d6f-84fd-eeae88c88a60')}
        style={{ height: '100%' }}
      >
        <MapView
          {...getTestId('MapView.e4db3ec5-838a-4104-99e3-d0d1c2b278ef')}
          ref={mapRef}
          provider={PROVIDER_GOOGLE}
          showsMyLocationButton={false}
          initialRegion={initialLocation}
          showsUserLocation={true}
          onRegionChange={_.debounce(setY, 200, {
            leading: true,
            trailing: false,
          })}
          style={{
            position: 'absolute',
            width: '100%',
            height: '120%',
          }}
        >
          {y?.latitude ? (
            <Marker
              {...getTestId('Marker.74d7a9a9-2c72-4c9a-8166-8f867754dcd3')}
              key={`key_${y.latitude}_${y.longitude}`}
              coordinate={y}
            />
          ) : (
            <></>
          )}
        </MapView>
        <AppHeader disableSafeArea 
          {...getTestId('AppHeader.8d407d6d-fa27-4d6f-84fd-eeae88c88a61')}
          bgColor={'transparent'}
          statusBarStyle={'dark-content'}
          headerText={t('Profile.NationalAddress.Header')}
          leftIcon={{
            icon: 'ArrowLeft',
            action: () => multiStepContext?.setActiveStep(0),
          }}
        />
        <View
          pointerEvents={'box-none'}
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            marginHorizontal: 20,
          }}
        >
          {y?.latitude ? (
            <Button
              {...getTestId('Button.8d407d6d-fa27-4d6f-84fd-eeae88c88a69')}
              label={t('Save.Button')}
              action={onSubmitNationalAddress}
            />
          ) : (
            <></>
          )}
        </View>
      </SafeAreaView>
      <Loader visible={loading} />
    </>
  );
}
