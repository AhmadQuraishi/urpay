// @flow

import {useFocusEffect, useNavigation, useRoute} from '@react-navigation/core';
import React, {useCallback, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {getUserWallets} from 'src/redux/redux.selectors';
import {setDeliveryAddressHeaders} from 'src/v2/features/marketplace/util';
import useDefaultDeliveryAddress from '../../hooks/useDefaultDeliveryAddress';

const useController = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const routeParams = useRoute().params;
  const userMobile = useSelector(getUserMobile);
  const dispatch = useDispatch();
  const currentPage = useRef(0);
  const hasMore = useRef(false);
  const flatListRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [savedLocations, setSavedLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState({});
  const [updatingDefaultLocation, setUpdatingDefaultLocation] = useState(false);
  const userWallets = useSelector(getUserWallets);
  const [refreshing, setRefreshing] = useState(false);
  const addressCellActionLayout = useRef(0);
  const addressContainerCellLayout = useRef(0);
  const fromLandingScreen = routeParams?.fromLandingScreen || false;
  const [uiDefaultLocations, setUiDefaultLocations] = useState({});

  const walletNumber = userWallets[0].id;
  const limit = 10;
  const {updateDefaultDeliveryAddress} = useDefaultDeliveryAddress();
  const getSavedLocations = useCallback(async () => {
    const isFirstPage = currentPage.current === 0;

    if (!hasMore.current && !isFirstPage) {
      return;
    }

    if (!isFirstPage) {
      setLoadingMore(true);
    }

    try {
      const result = await API.API_Calls.Store.getDeliveryAddressList({
        limit,
        offset: currentPage.current,
        walletNumber: walletNumber,
      });

      if (result.withError) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
      } else {
        const newLocations = result.body?.customerDeliveryAddresses || [];
        if (newLocations.length < limit) {
          hasMore.current = false;
        } else {
          hasMore.current = true;
        }

        const locationsWithAddresses = newLocations.map((item) => {
          return {
            id: item.id,
            locationName: item.locationName,
            latitude: item.latitude,
            longitude: item.longitude,
            address: item?.streetNameEn,
            isDefault: item.isDefault,
          };
        });

        setSavedLocations((prev) =>
          isFirstPage
            ? locationsWithAddresses
            : [...prev, ...locationsWithAddresses]
        );

        if (isFirstPage) {
          const defaultStatuses = {};
          locationsWithAddresses.forEach((loc) => {
            defaultStatuses[loc.id] = loc.isDefault;
          });
          setUiDefaultLocations(defaultStatuses);
        }

        if (hasMore) {
          currentPage.current = currentPage.current + 1;
        }
        if (locationsWithAddresses.length > 0) {
          const defaultLoc =
            locationsWithAddresses.find((loc) => loc.isDefault) ||
            locationsWithAddresses[0];
          if (defaultLoc) {
            setSelectedLocation((prevSelectedLocation) => {
              if (
                prevSelectedLocation?.id &&
                locationsWithAddresses.some(
                  (locationWithAddress) =>
                    locationWithAddress?.id === prevSelectedLocation?.id
                )
              ) {
                return {
                  ...prevSelectedLocation,
                  ...locationsWithAddresses.find(
                    (location) => location.id === prevSelectedLocation.id
                  ),
                };
              } else {
                return defaultLoc;
              }
            });
          }
        }
      }
    } catch (e) {
      dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [dispatch, walletNumber, t]);

  useFocusEffect(
    useCallback(() => {
      currentPage.current = 0;
      getSavedLocations();
    }, [getSavedLocations])
  );

  const handleAddNewLocation = () => {
    navigation.navigate(
      MarketPlaceRoutesList.PHYSICAL.PHYSICAL_ADD_DELIVERY_ADDRESS,
      {
        ...routeParams,
      }
    );
  };

  const handleEdit = () => {
    navigation.navigate(
      MarketPlaceRoutesList.PHYSICAL.PHYSICAL_ADD_DELIVERY_ADDRESS,
      {
        ...routeParams,
        selectedLocation: selectedLocation,
      }
    );
  };

  const handleDeleteLocation = async (location) => {
    try {
      setLoading(true);
      setLoadingMore(false);
      currentPage.current = 0;

      const result = await API.API_Calls.Store.deleteDeliveryAddress({
        id: location.id,
        walletNumber: walletNumber,
      }).catch((e) => e);

      await setDeliveryAddressHeaders();

      if (result.withError) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
      } else {
        await getSavedLocations().then(() => {
          dispatch(SetToast(t('UrpayStore.LocDel.Description'), 'success'));
        });
      }
    } catch (e) {
      dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  const saveChanges = async (location) => {
    setUpdatingDefaultLocation(true);
    try {
      let locationToUpdate = location;
      if (fromLandingScreen && Object.keys(uiDefaultLocations).length > 0) {
        const defaultLocationId = Object.keys(uiDefaultLocations).find(
          (id) => uiDefaultLocations[id] === true
        );

        if (defaultLocationId) {
          const defaultLocation = savedLocations.find(
            (loc) => loc.id === defaultLocationId
          );
          if (defaultLocation) {
            locationToUpdate = defaultLocation;
          }
        }
      }

      const result = await API.API_Calls.Store.updateDeliveryAddress({
        ...locationToUpdate,
        walletNumber: walletNumber,
        isDefault: true,
      }).catch((e) => e);
      updateDefaultDeliveryAddress();

      if (result.withError) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
        return false;
      } else {
        currentPage.current = 0;
        await getSavedLocations();
        setSelectedLocation({...locationToUpdate, isDefault: true});
        flatListRef?.current?.scrollToIndex({
          index: 0,
        });
        return true;
      }
    } catch (e) {
      dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
      return false;
    } finally {
      setUpdatingDefaultLocation(false);
    }
  };

  const onConfirmLocation = async () => {
    if (fromLandingScreen) {
      const success = await saveChanges(selectedLocation);
      if (success) {
        navigation.navigate(MarketPlaceRoutesList.MARKETPLACE_MAIN_PAGE, {});
      }
    } else {
      navigation.navigate(MarketPlaceRoutesList.MARKETPLACE_CHECKOUT, {
        ...routeParams,
        selectedLocation: selectedLocation,
        products: routeParams?.products,
        cartTotal: routeParams?.cartTotal,
        giftDetails: routeParams?.giftDetails,
        isVirtual: false,
      });
    }
  };

  const updateDefaultLocation = async (location) => {
    if (fromLandingScreen) {
      const newUiDefaultLocations = {};
      savedLocations.forEach((loc) => {
        newUiDefaultLocations[loc.id] = loc.id === location.id;
      });
      setUiDefaultLocations(newUiDefaultLocations);
      setSelectedLocation(location);
    } else {
      await saveChanges(location);
    }
  };

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    setLoadingMore(false);
    currentPage.current = 0;
    hasMore.current = true;

    try {
      currentPage.current = 0;
      await getSavedLocations();
    } catch (e) {
      dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
    } finally {
      setRefreshing(false);
    }
  }, [getSavedLocations, dispatch, t]);

  const isLocationDefaultInUI = useCallback(
    (locationId) => {
      if (fromLandingScreen) {
        return uiDefaultLocations[locationId] || false;
      } else {
        const location = savedLocations.find((loc) => loc.id === locationId);
        return location?.isDefault || false;
      }
    },
    [fromLandingScreen, savedLocations, uiDefaultLocations]
  );

  return {
    t,
    selectedLocation,
    setSelectedLocation,
    handleAddNewLocation,
    userMobile,
    loading,
    loadingMore,
    handleEdit,
    savedLocations,
    onConfirmLocation,
    updatingDefaultLocation,
    handleDeleteLocation,
    getSavedLocations,
    updateDefaultLocation,
    refreshing,
    handleRefresh,
    flatListRef,
    addressCellActionLayout,
    addressContainerCellLayout,
    fromLandingScreen,
    isLocationDefaultInUI,
  };
};

export default useController;
