import {useNavigation} from '@react-navigation/core';
import {useCallback, useState, useRef, useEffect} from 'react';
import {useTranslation} from 'react-i18next';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {useRoute} from '@react-navigation/core';
import {
  marketplaceNavigate,
  setDeliveryAddressHeaders,
} from 'src/v2/features/marketplace/util';
import {useDispatch, useSelector} from 'react-redux';
import api from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import useDefaultDeliveryAddress from 'src/v2/features/marketplace/physical/hooks/useDefaultDeliveryAddress';
import {getUserWallets} from 'urpay/redux/redux.selectors';

const useController = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState('');

  const [loading, setLoading] = useState(false);
  const routeParams = useRoute().params;
  const route = useRoute();
  const mapRef = useRef(null);
  const dispatch = useDispatch();
  const userWallets = useSelector(getUserWallets);

  const walletNumber = userWallets[0].id;
  const {hasDefaultDeliveryAddress} = useDefaultDeliveryAddress();
  const [locateToCurrent, setLocateToCurrent] = useState(
    route.params?.locateToCurrent
  );

  const [savedDeliveryLocationItem, setSavedDeliveryLocationItem] = useState(
    route?.params?.selectedLocation
  );
  const [customLocationValue, setCustomLocationValue] = useState(
    savedDeliveryLocationItem ? savedDeliveryLocationItem?.locationName : 'Home'
  );
  const [selectedLocationAddress, setSelectedLocationAddress] = useState(
    savedDeliveryLocationItem?.address
  );
  const [isDefault, setIsDefault] = useState(
    savedDeliveryLocationItem ? savedDeliveryLocationItem?.isDefault : false
  );
  const fromLandingScreen = routeParams?.fromLandingScreen || false;
  const handleLocationChange = useCallback((location) => {
    if (!location) {
      return;
    }

    setSelectedLocation(location.pinLocation);
    setSelectedAddress(location.address);
  }, []);

  useEffect(() => {
    if (route.params?.selectedLocation) {
      setSavedDeliveryLocationItem(route?.params?.selectedLocation);
      // handleLocationChange(route?.params?.selectedLocation);
    }
  }, [route.params?.selectedLocation]);

  useEffect(() => {
    if (route.params?.selectedLocation) {
      const {latitude, longitude} = route?.params?.selectedLocation;
      centerMapOnLocation(latitude, longitude);
    }
  }, [route.params?.locateToCurrent, route.params?.selectedLocation]);

  const centerMapOnLocation = (latitude, longitude) => {
       const lat = Number(latitude);
    const lng = Number(longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      return;
    }

    mapRef.current?.animateToRegion({
      latitude: lat,
      longitude: lng,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    });
  };

  const handleNext = () => {
    // navigation.navigate(
    //   MarketPlaceRoutesList.PHYSICAL.PHYSICAL_MANAGE_DELIVERY_ADDRESSES,
    //   {
    //     ...routeParams,
    //     location: selectedLocation,
    //     address: selectedAddress,
    //     products: routeParams?.products,
    //     cartTotal: routeParams?.cartTotal,
    //     giftDetails: routeParams?.giftDetails,
    //     fromLandingScreen: fromLandingScreen,
    //   }
    // );
    marketplaceNavigate(MarketPlaceRoutesList.MARKETPLACE_MAIN_PAGE);
  };

  const saveOrUpdateLocation = useCallback(async () => {
    setLoading(true);
    try {
      const commonPayload = {
        isDefault: isDefault,
        latitude: selectedLocation?.latitude.toString(),
        longitude: selectedLocation?.longitude.toString(),
        streetNameEn:
          selectedLocationAddress ?? savedDeliveryLocationItem?.address,
        locationName: customLocationValue?.trim(),
        walletNumber: walletNumber,
      };
      const result = savedDeliveryLocationItem?.id
        ? await api.API_Calls.Store?.updateDeliveryAddress({
            ...commonPayload,
            id: savedDeliveryLocationItem.id,
          }).catch((e) => e)
        : await api.API_Calls.Store?.createDeliveryAddress(commonPayload).catch(
            (e) => e
          );
      dispatch(SetToast(t('neopStore.Location.SuccessMsg'), 'success'));
      await setDeliveryAddressHeaders();
      if (result.withError) {
        dispatch(SetToast(api.getErrorMessage(result.errorCode), 'danger'));
      } else {
        handleNext();
        // onNextPressed(selectedLocationAddress);
      }
    } catch (e) {
      console.log('Error in saveOrUpdateLocation:', e, e?.errorCode);
    } finally {
      setLoading(false);
    }
  }, [
    customLocationValue,
    isDefault,
    savedDeliveryLocationItem,
    selectedLocation,
    selectedLocationAddress,
    walletNumber,
  ]);

  return {
    t,
    navigation,
    handleLocationChange,
    handleNext,
    saveOrUpdateLocation,
    setCustomLocationValue,
    setSelectedLocationAddress,
    setIsDefault,
    isDefault,
    selectedLocationAddress,
    customLocationValue,
    locateToCurrent,
    mapRef,
    savedDeliveryLocationItem,
    fromLandingScreen,
    loading,
  };
};

export default useController;
