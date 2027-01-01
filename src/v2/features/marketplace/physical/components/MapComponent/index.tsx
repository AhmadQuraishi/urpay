import React, {useRef, useState, useCallback} from 'react';
import {KeyboardAvoidingView, Keyboard} from 'react-native';
import {View, Alert, Platform} from 'react-native';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import Geocoder from 'react-native-geocoding';
import Geolocation from 'react-native-geolocation-service';
import {PERMISSIONS, request} from 'react-native-permissions';
import style from './styles';
import {Util} from 'urpay/utils';
import IconsV2 from 'src/components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {useTranslation} from 'react-i18next';
import {getUserAddress} from 'src/v2/features/marketplace/digital/util';
import AppContext from 'urpay/utils/AppContext';
import {Appearance} from 'react-native';
import darkMapStyles from './darkMapStyles.json';
import Text from 'src/v2/components/atoms/text';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import ChoiceBar, {
  IChoiceChipProps,
} from 'src/v2/components/organisms/choiceBar';
import Card from 'src/v2/components/atoms/card';
import SearchBar from 'src/v2/components/molecules/searchBar';
import InputField from 'src/v2/components/atoms/inputField';
import Avatar from 'src/v2/components/atoms/avatar';
import Switch from 'src/v2/components/atoms/switch';
import { getScreenHight } from 'urpay/utils/dimensionsUtil';

const colorScheme = Appearance.getColorScheme();

interface MapComponentProps {
  onLocationChange: (location: {
    pinLocation: {latitude: number; longitude: number};
    address: string;
  }) => void;
  initialLocation: {latitude: number; longitude: number};
  onSearch: (results: any[]) => void;
  onNextPressed: (selectedLocationAddress: string) => void;
  mapRef: React.RefObject<MapView>;
  savedDeliveryLocationItem: any;
  customLocationValue: string;
  setCustomLocationValue: (value: string) => void;
  selectedLocationAddress: string;
  setSelectedLocationAddress: (value: string) => void;
  isDefault: boolean;
  setIsDefault: (value: boolean) => void;
}
export const MapComponent = ({
  onLocationChange,
  initialLocation,
  onSearch,
  mapRef,
  savedDeliveryLocationItem,
  customLocationValue,
  setCustomLocationValue,
  selectedLocationAddress,
  setSelectedLocationAddress,
  isDefault,
  setIsDefault,
}: MapComponentProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const isMapLoaded = React.useRef(false);
  const marker = React.useRef(null);

  const [currentLocation, setCurrentLocation] = useState(initialLocation);
  const [userLocation, setUserLocation] = useState(null);

  const pinLocationRef = useRef(initialLocation);
  const isHomeOrWork = ['home', 'work'].includes(
    String(customLocationValue).toLowerCase()
  );
  const [isCustomLocation, setIsCustomLocation] = useState(!isHomeOrWork);

  const {t} = useTranslation();
  const dark = AppContext.get(Util.Constants.THEME.IS_DARK, true);
  const isDark = dark ? dark.isDark : colorScheme === 'dark';

  const [keyboardVisible, setKeyboardVisible] = useState(false);

  React.useEffect(() => {
    const keyboardWillShowListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      }
    );

    const keyboardWillHideListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardWillShowListener.remove();
      keyboardWillHideListener.remove();
    };
  }, []);

  const locationObtions: IChoiceChipProps<string>[] = React.useMemo(
    () => [
      {
        label: t('Home.Tab'),
        payload: 'Home',
      },
      {
        label: t('Work.Tab'),
        payload: 'Work',
      },
      {
        label: t('Custom.Tab'),
        payload: 'Custom',
      },
    ],
    []
  );

  const setUserAddress = useCallback(
    async (lat, lng) => {
      try {
        const address = await getUserAddress(lat, lng);

        setSelectedLocationAddress(address);
        onLocationChange?.({
          pinLocation: pinLocationRef.current,
          address: address,
        });
      } catch (error) {
        console.error('Failed to fetch user address:', error);
      }
    },
    [onLocationChange, setSelectedLocationAddress]
  );

  const locateCurrentPosition = React.useCallback(() => {
    Geolocation.getCurrentPosition(
      (position) => {
        const initialPosition = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          latitudeDelta: 0.025,
          longitudeDelta: 0.025,
        };
        if (Platform.OS === 'android' && !savedDeliveryLocationItem) {
          mapRef.current.animateToRegion(initialPosition, 250);
        }
        setCurrentLocation(initialPosition);
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        pinLocationRef.current = initialPosition;
        if (!savedDeliveryLocationItem?.address) {
          setUserAddress(initialPosition.latitude, initialPosition.longitude);
        } else {
          setUserAddress(
            savedDeliveryLocationItem.latitude,
            savedDeliveryLocationItem.longitude
          );
        }
      },
      (error) => Alert.alert(error.message),
      {enableHighAccuracy: true, timeout: 30000}
    );
  }, [savedDeliveryLocationItem, setUserAddress, mapRef]);

  const requestLocationPermission = useCallback(async () => {
    try {
      if (Platform.OS === 'ios') {
        const response = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        if (response === 'granted') {
          locateCurrentPosition();
        }
      } else {
        const response = await request(
          PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
        );
        if (response === 'granted') {
          locateCurrentPosition();
        }
      }
    } catch (error) {
      console.error('Error requesting location permission:', error);
    }
  }, [locateCurrentPosition]);

  const handleSearch = React.useCallback(
    async (text) => {
      if (text.length > 2) {
        try {
          const geo = await Geocoder.from(text);
          if (geo.results && geo.results.length > 0) {
            const firstResult = geo.results[0];
            const location = firstResult.geometry.location;
            const newRegion = {
              latitude: location.lat,
              longitude: location.lng,
              latitudeDelta: 0.025,
              longitudeDelta: 0.025,
            };
            mapRef.current?.animateToRegion(newRegion, 1000);
            pinLocationRef.current = newRegion;
            setUserAddress(location.lat, location.lng);
            onSearch?.(geo.results);
          }
        } catch (error) {
          console.error('Error during geocoding:', error);
        }
      }
    },
    [mapRef, onSearch, setUserAddress]
  );

  React.useEffect(() => {
    if (savedDeliveryLocationItem) {
      const initialPosition = {
        latitude: parseFloat(savedDeliveryLocationItem.latitude),
        longitude: parseFloat(savedDeliveryLocationItem.longitude),
        latitudeDelta: 0.025,
        longitudeDelta: 0.025,
      };
      setCustomLocationValue?.(savedDeliveryLocationItem?.locationName ?? '');
      setIsDefault(savedDeliveryLocationItem?.isDefault);
      setCurrentLocation(initialPosition);
      pinLocationRef.current = initialPosition;
    }
    requestLocationPermission();
  }, [savedDeliveryLocationItem]);

  const handleChangeLocation = (x) => {
    if (!isMapLoaded.current) {
      isMapLoaded.current = true;
      return;
    }
    pinLocationRef.current = x;
    setUserAddress(x?.latitude, x?.longitude);

    if (mapRef.current && marker.current && x) {
      mapRef?.current?.animateToRegion?.(x, 500);
      marker?.current?.animateMarkerToCoordinate?.(x, 250);
    }
  };

  React.useEffect(() => {
    requestLocationPermission();
  }, [requestLocationPermission]);

  const getChoiceBarInitValue = useCallback(() => {
    const locationName = savedDeliveryLocationItem?.locationName ?? 'Home';
    if (locationName !== 'Home' && locationName !== 'Work') {
      return locationObtions?.findIndex((item) => item.label === 'Custom');
    } else {
      return locationObtions?.findIndex((item) => item.label === locationName);
    }
  }, [savedDeliveryLocationItem]);
  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardAvoiding}>
        {/*
        <LinearGradient
          colors={[
            AppStylesV2.isDark
              ? AppStylesV2.background_dark_80
              : AppStylesV2.background_light_90,
            AppStylesV2.isDark
              ? 'transparent'
              : AppStylesV2.background_light_5,
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={[
            styles.LinearGradient,
            {
              height:
                Platform.OS === 'android' ? insets.top : insets.top + 24,
            },
          ]}
        /> */}
        <MapView
          customMapStyle={isDark ? darkMapStyles : []}
          provider={PROVIDER_GOOGLE}
          ref={mapRef}
          initialRegion={currentLocation}
          isFullPage={true}
          onRegionChangeComplete={handleChangeLocation}
          style={styles.map}>
          {userLocation ? (
            <Marker coordinate={userLocation}>
              <IconsV2
                name="UserLocation"
                width={32}
                height={32}
                fill={AppStylesV2.border_secondary}
              />
            </Marker>
          ) : null}
          <Marker
            ref={marker}
            coordinate={{
              latitude: Number(currentLocation?.latitude || 0),
              longitude: Number(currentLocation?.longitude || 0),
            }}
          />
        </MapView>
        <View style={styles.searchAndHeaderContainer}>
          <Text
            label={{key:"neopStore.Location.Header"}}
            textSize="XXL"
            weight="bold"
            color={AppStylesV2.content_heading}
          />
          <PageSpace size={24} />
          <SearchBar
            onSearchChange={(text) => handleSearch(text)}
            placeholderKey={t('UrpayStore.Location.Placeholer1')}
          />
        </View>

        <Avatar
          iconName="mpMarkerV2"
          style={[
            styles.mapLocationIcon,
            !isCustomLocation && {bottom: getScreenHight(30)},
            keyboardVisible && {display: 'none'},
          ]}
          size="medium"
          onPress={() => {
            mapRef.current.animateToRegion(currentLocation, 250);
          }}
          iconStyle={{width: 24, height: 24}}
        />
        <View
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          style={[
            styles.locationDetailsContainer,
            keyboardVisible && styles.locationDetailsContainerWithKeyboard,
          ]}>
          <Text
            label={{key:"foodPickup.selectedLocation"}}
            textSize="M"
            weight="medium"
            color={AppStylesV2.content_paragraph}
          />

          <Text
            label={selectedLocationAddress}
            textSize="M"
            weight="light"
            numberOfLines={1}
            color={AppStylesV2.content_body}
            style={styles.locationAddress}
          />

          {/*
          <View style={styles.switcherContainer}>
            <Switcher
              initialValue={saveLocation}
              value={saveLocation}
              disabled={isEmpty(customLocationValue) && !saveLocation}
              upperFunction={() => setSaveLocation(!saveLocation)}
              closedBgColor={AppStylesV2.button_secondary}
              bgColor={AppStylesV2.primary}
            />
            <TextV2
              size={14}
              weight={510}
              color={AppStylesV2.content_heading}
              style={styles.switcherLabel}>
              {t('SaveLocation.Toggle')}
            </TextV2>
          </View> */}
          <PageSpace size={16} />
          <Card
            style={{borderWidth: 0.7, borderColor: AppStylesV2.border_default}}>
            <Text
              label={t('UrpayStore.Location.Placeholder2')}
              textSize="M"
              weight="medium"
              color={AppStylesV2.content_heading}
            />
            <PageSpace />
            <ChoiceBar
              chipsList={locationObtions}
              onPress={(payload) => {
                if (payload === 'Custom') {
                  setIsCustomLocation(true);
                  setCustomLocationValue?.('');
                } else {
                  setIsCustomLocation(false);
                  setCustomLocationValue?.(payload);
                }
              }}
              initialIndex={getChoiceBarInitValue()}
            />
          </Card>
          {isCustomLocation && (
            <>
              <PageSpace size={24} />
              <InputField
                maxLength={20}
                style={styles.overridedInputField}
                value={customLocationValue}
                placeholder={t('UrpayStore.Location.Placeholder2')}
                onTextChange={setCustomLocationValue}
              />
            </>
          )}
          <PageSpace size={16} />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            <Text
              label={t('foodPickup.default')}
              textSize="M"
              weight="medium"
              color={AppStylesV2.content_heading}
            />
            <Switch value={isDefault} onValueChange={setIsDefault} />
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};
