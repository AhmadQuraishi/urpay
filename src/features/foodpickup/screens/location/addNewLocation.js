// @flow

import {useRoute} from '@react-navigation/core';
import {useNavigation} from '@react-navigation/native';
import _, {isEmpty} from 'lodash';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Alert, Platform, TouchableOpacity, View} from 'react-native';
import Geocoder from 'react-native-geocoding';
import Geolocation from 'react-native-geolocation-service';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {PERMISSIONS, request} from 'react-native-permissions';
import {useDispatch} from 'react-redux';
import getTestId from 'urpay/utils/getTestId';

import {SetToast} from 'urpay/redux/redux.actions';
import {AppStylesV2} from 'src/AppV2.style';
import {Button_Icon} from 'src/components/Button.Icon';
import {default as Icon, default as IconsV2} from 'src/components/IconsV2';
import {Switcher} from 'src/components/InputFieldsV2';
import InputField from 'src/components/InputFieldsV2/textInput';
import KeyboardAvoidingView from 'src/components/KeyboardAvoidingView';
import PageContainer from 'src/components/PageContainer';
import TextV2 from 'src/components/TextV2';
import i18n from 'src/i18next/i18n';

import API from 'urpay/api';
import Env from 'urpay/env';
import {Util} from 'urpay/utils';
import Button from 'src/components/ButtonV2';

export const AddNewLocation = ({
  onLocationUpdate,
  onAddLocationClose,
  editedLocation,
  oldSelectedLocation,
}): React.Node => {
  const navigation = useNavigation();
  const route = useRoute();
  const {t} = useTranslation();
  const dispatch = useDispatch();

  const map = React.useRef(null);
  const marker = React.useRef(null);
  const mapLocationChange = React.useRef();
  const pinLocationRef = React.useRef({
    latitude: !isEmpty(editedLocation)
      ? editedLocation?.lat
      : oldSelectedLocation
        ? oldSelectedLocation.latitude
        : API.headerData.lat,
    longitude: !isEmpty(editedLocation)
      ? editedLocation?.lng
      : oldSelectedLocation
        ? oldSelectedLocation.longitude
        : API.headerData.long,
    latitudeDelta: 0.025,
    longitudeDelta: 0.025,
  });
  const addressRef = React.useRef(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [selectedLocationAddress, setSelectedLocationAddress] = useState('');
  const [customLocationValue, setCustomLocationValue] = useState(
    !isEmpty(editedLocation) ? editedLocation?.name : ''
  );
  const [showCustomLocationField, setShowCustomLocationField] = useState(
    !isEmpty(editedLocation) ? true : false
  );
  const [loading, setLoading] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const isMapLoaded = React.useRef(false);

  React.useEffect(() => {
    requestLocationPermission().then();
  }, [API.headerData.fpLat, API.headerData.fpLong]);

  const locateCurrentPosition = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        let initialPosition = {
          latitude: !isEmpty(editedLocation)
            ? editedLocation?.lat
            : oldSelectedLocation
              ? oldSelectedLocation.latitude
              : position.coords.latitude,
          longitude: !isEmpty(editedLocation)
            ? editedLocation?.lng
            : oldSelectedLocation
              ? oldSelectedLocation.longitude
              : position.coords.longitude,
          latitudeDelta: 0.025,
          longitudeDelta: 0.025,
        };
        setCurrentLocation(initialPosition);
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        pinLocationRef.current = initialPosition;
        setUserAddress(initialPosition.latitude, initialPosition.longitude);
      },
      (error) => Alert.alert(error.message),
      {enableHighAccuracy: true, timeout: 30000}
    );
  };

  const requestLocationPermission = async () => {
    try {
      if (Platform.OS === 'ios') {
        var response = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        if (response === 'granted') {
          locateCurrentPosition();
        }
      } else {
        var response = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
        if (response === 'granted') {
          locateCurrentPosition();
        }
      }
    } catch (error) {}
  };
  const closeModel = () => {
    onAddLocationClose ? onAddLocationClose() : navigation.goBack();
  };
  const onSelectLocation = () => {
    if (mapLocationChange.current) {
      clearTimeout(mapLocationChange.current);
    }

    if (pinLocationRef.current) {
      setUserAddress(
        pinLocationRef.current?.latitude,
        pinLocationRef.current?.longitude
      );
      route?.params?.onLocationChange({
        pinLocation: pinLocationRef.current,
        address: addressRef.current,
      });
    }

    navigation.goBack();
  };

  const saveNewLocation = async () => {
    setLoading(true);
    try {
      const payload = {
        lat: pinLocationRef.current?.latitude,
        lng: pinLocationRef.current?.longitude,
        name: customLocationValue.trim(),
        address: selectedLocationAddress,
        is_default: true,
      };
      if (!isEmpty(editedLocation)) {
        payload.locationId = editedLocation?._id;
      }

      let result = !isEmpty(editedLocation)
        ? await API.API_Calls.NGO.updateLocation(payload)
        : await API.API_Calls.NGO.addNewLocation(payload);

      if (result.withError === true) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
      } else {
        onLocationUpdate ? onLocationUpdate() : null;
      }
      setLoading(false);
    } catch (e) {
      setLoading(false);

      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  const handleChangeLocation = (x) => {
    if (!isMapLoaded.current) {
      isMapLoaded.current = true;
      return;
    }
    pinLocationRef.current = x;
    setUserAddress(x?.latitude, x?.longitude);

    if (map.current && marker.current && x) {
      map?.current?.animateToRegion?.(x, 500);
      marker?.current?.animateMarkerToCoordinate?.(x, 250);
      // setPinLocation(x);
    }
  };

  const setUserAddress = (lat, lng) => {
    Geocoder.init(Env.USER_LOCATION, {language: i18n.language});
    Geocoder.from(lat, lng)
      .then((json) => {
        const selectedAddress = {
          streetNo: json.results[0]?.address_components[0]?.long_name || '',
          route: json.results[0]?.address_components[1]?.long_name || '',
          locality: json.results[0]?.address_components[2]?.long_name || '',
          administrative:
            json.results[0]?.address_components[4]?.long_name || '',
          country: json.results[0]?.address_components[5]?.long_name || '',
          district: json.results[0]?.address_components[3]?.long_name || '',
        };
        let selectedAddressString = `${selectedAddress.streetNo} ${selectedAddress.locality}, ${selectedAddress.district}, ${selectedAddress.administrative}`;
        selectedAddressString = selectedAddressString
          .trim()
          .replace(', ,', ',');
        setSelectedLocationAddress(selectedAddressString);

        const currentAddress = _.find(
          json.results[0]?.address_components,
          (address) => address.types.includes('sublocality')
        );
        addressRef.current = {
          // formattedAddress: json.results[0].formatted_address,
          // address:
          currentAddress: currentAddress?.long_name,
        };
      })
      .catch((error) => console.log(error));
  };
  const getLocationDetailsPopupHeight = () => {
    if (showCustomLocationField) {
      return 307;
    } else {
      return 240;
    }
  };

  return (
    <>
      <View
        {...getTestId('View.32b206b2-fec7-4c0f-be49-3da7c0a7ed11')}
        style={{
          backgroundColor: AppStylesV2.background_light,
          height: '100%',
        }}>
        <KeyboardAvoidingView
          {...getTestId(
            'KeyboardAvoidingView.77fb91d3-b8cf-4f39-993a-cb33091959fb'
          )}>
          <PageContainer
            {...getTestId('PageContainer.dee672b7-2840-4b74-b5ac-47208a6f765f')}
            bgColor={AppStylesV2.background_default}
            withPadding={false}
            withScroll={false}
            withBottomPadding={true}>
            <View
              {...getTestId('View.7f3dedb6-6ab6-4968-9f74-bee2c78b4d7d')}
              style={{
                height:
                  Util.Functions.GetDeviceDimensions().height -
                  getLocationDetailsPopupHeight(),
                justifyContent: 'space-between',
                flex: 1,
                maxHeight:
                  Util.Functions.GetDeviceDimensions().height -
                  getLocationDetailsPopupHeight(),
                display: 'flex',
              }}>
              <MapView
                {...getTestId('MapView.b1fd0fe1-c533-4cda-beaf-b5a95332cb49')}
                provider={PROVIDER_GOOGLE}
                ref={map}
                initialRegion={currentLocation}
                isFullPage={true}
                onRegionChange={_.debounce(handleChangeLocation, 300, {
                  leading: true,
                  trailing: false,
                })}
                style={{
                  width: '100%',
                  height: '100%',
                  marginBottom: 12,
                }}>
                {userLocation ? (
                  <Marker
                    {...getTestId(
                      'Marker.ee1491f2-95d8-4254-8183-a197231673a4'
                    )}
                    coordinate={userLocation}>
                    <IconsV2
                      {...getTestId(
                        'IconsV2.f0009442-48f8-4622-b356-ce7749e1ac7b'
                      )}
                      name="UserLocation"
                      width={32}
                      height={32}
                    />
                  </Marker>
                ) : (
                  <></>
                )}
              </MapView>
            </View>
            <View
              {...getTestId('View.5ee45ff4-ac05-4aa0-9769-a861857fa868')}
              style={{
                alignItems: 'flex-start',
                justifyContent: 'center',
                position: 'absolute',
                top: '7%',
                left: '4%',
              }}>
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.fd1c2535-a5b5-464f-acda-e7d29f8b6175'
                )}
                hitSlop={{left: 5, top: 5, right: 5, bottom: 5}}
                onPress={closeModel}>
                <View
                  {...getTestId('View.5a822a10-256b-4d6a-8d8a-8cf5a523a2a2')}
                  style={{
                    borderRadius: 20,
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: 10,
                    backgroundColor: AppStylesV2.background_light,
                  }}>
                  <Icon
                    {...getTestId('Icon.6e0e6cda-ef02-46b8-a3d9-ad1869dd134c')}
                    name={'ArrowLeft'}
                    width={18}
                    height={18}
                    fill={AppStylesV2.primary}
                  />
                </View>
              </TouchableOpacity>
            </View>
            <Button_Icon
              icon={'MapLocation'}
              style={{
                position: 'absolute',
                bottom: getLocationDetailsPopupHeight(),
                // right: i18n.language == 'ar' ? undefined : 10,
                // left: i18n.language == 'ar' ? 10 : undefined,
                end: 10,
                borderRadius: 50,
                alignSelf: 'center',
              }}
              size={66}
              onPress={() => {
                map?.current?.animateToRegion?.(userLocation, 250);
              }}
            />
            <View
              {...getTestId('View.ef8046b4-3970-4c89-b74d-83dd531ef581')}
              style={{
                left: '50%',
                marginLeft: -24,
                // marginTop: -48,
                position: 'absolute',
                top:
                  (Util.Functions.GetDeviceDimensions().height -
                    getLocationDetailsPopupHeight()) /
                  2,
                width: 45,
                height: 45,
              }}>
              <Icon
                {...getTestId('Icon.276f2134-26c5-4740-a1d4-7e17a6eecc87')}
                name="MapMarker"
                width={45}
                height={45}
              />
            </View>

            <View
              {...getTestId('View.0e8d8aaa-af81-402b-abbf-89c428b1dfb1')}
              style={{
                position: 'absolute',
                bottom: 0,
                width: '100%',
                height: getLocationDetailsPopupHeight(),
                padding: 24,
                backgroundColor: AppStylesV2.background_light,
                borderTopLeftRadius: 24,
                borderTopRightRadius: 24,
              }}>
              <TextV2
                {...getTestId('TextV2.e7e64745-588c-4f5c-8e38-0d332e018281')}
                size={14}
                weight={510}
                color={AppStylesV2.content_heading}>
                {t('FoodPickup.Location.Label')}
              </TextV2>
              <TextV2
                {...getTestId('TextV2.b414b9a8-34c2-4876-8f3a-564c53dff314')}
                size={14}
                weight={400}
                numberOfLines={1}
                color={AppStylesV2.content_paragraph}
                style={{
                  marginBottom: 0,
                  minHeight: 50,
                  display: 'flex',
                  alignItems: 'center',
                  lineHeight: 50,
                }}>
                {selectedLocationAddress}
              </TextV2>
              <View
                {...getTestId('View.4900f1fe-2738-457f-975e-2a4283c2ecf3')}
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 24,
                }}>
                <Switcher
                  {...getTestId(
                    'Switcher.a921b961-5018-4a32-9353-33e8bb879b5c'
                  )}
                  initialValue={showCustomLocationField}
                  value={showCustomLocationField}
                  style={{height: 26, width: 44}}
                  upperFunction={setShowCustomLocationField}></Switcher>
                <TextV2
                  {...getTestId('TextV2.acd2868c-11c3-463e-a2e4-5c0c388fe8f5')}
                  size={14}
                  weight={510}
                  color={AppStylesV2.content_heading}
                  style={{
                    marginLeft: 8,
                    marginTop: 10,
                  }}>
                  {t('SaveLocation.Toggle')}
                </TextV2>
              </View>
              {showCustomLocationField ? (
                <InputField
                  {...getTestId(
                    'InputField.7984e883-7ebe-4d0d-99b7-3c584ca2869d'
                  )}
                  maxLength={20}
                  style={{marginBottom: 8}}
                  inputFieldStyle={{marginTop: 8}}
                  value={customLocationValue}
                  placeholder={t('FoodPickup.Location.Label2')}
                  label={t('FoodPickup.Location.Label2')}
                  onChange={setCustomLocationValue}
                />
              ) : null}
              <Button
                style={{
                  width: '100%',
                  alignSelf: 'center',
                }}
                label={
                  showCustomLocationField && customLocationValue.trim()
                    ? !isEmpty(editedLocation)
                      ? t('UpdateLocation.Button')
                      : t('SaveLocation.Button')
                    : t('foodPickup.useThisLocation')
                }
                action={() =>
                  showCustomLocationField
                    ? saveNewLocation()
                    : onSelectLocation()
                }
                disabled={
                  showCustomLocationField &&
                  customLocationValue.trim().length < 3
                }
                loading={loading}
              />
            </View>
          </PageContainer>
        </KeyboardAvoidingView>
      </View>
      {/*</SliderModalV2>*/}
    </>
  );
};
