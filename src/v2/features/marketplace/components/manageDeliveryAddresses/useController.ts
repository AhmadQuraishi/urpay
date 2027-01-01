import {useCallback, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {getUserWallets} from 'src/redux/redux.selectors';
import {
  marketplaceNavigate,
  setDeliveryAddressHeaders,
} from 'src/v2/features/marketplace/util';
import useDefaultDeliveryAddress from 'src/v2/features/marketplace/physical/hooks/useDefaultDeliveryAddress';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import {DeliveryAddressItemType} from 'src/v2/features/marketplace/api/marketplace.types';
import {InfoModelRef} from 'src/v2/components/templates/sheets/infoModal';

const useController = () => {
  const {t} = useTranslation();
  const [version, setVersion] = useState(0);
  // const routeParams = useRoute().params;
  const userMobile = useSelector(getUserMobile);
  const dispatch = useDispatch();
  const flatListRef = useRef(null);
  const infoModalRef = useRef<InfoModelRef>(null);
  const [savedLocations, setSavedLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState({});
  const [updatingDefaultLocation, setUpdatingDefaultLocation] = useState(false);
  const userWallets = useSelector(getUserWallets);
  const [selectedItemForDelete, setSelectedItemForDelete] = useState(null);
  const addressCellActionLayout = useRef(0);
  const addressContainerCellLayout = useRef(0);
  const fromLandingScreen = true; //routeParams?.fromLandingScreen || false;
  const [uiDefaultLocations, setUiDefaultLocations] = useState({});

  const walletNumber = userWallets[0].id;
  const {updateDefaultDeliveryAddress} = useDefaultDeliveryAddress();
  const fetchData = async (
    request?: ListViewRequest
  ): Promise<ListViewResponse<{item: DeliveryAddressItemType}>> => {
    const limit = request?.pagination?.limit || 100;
    const offset = request?.pagination?.offset || 0;
    const isCompleted = request?.pagination?.isCompleted || false;
    console.log({isCompleted, request});

    if (isCompleted) {
      return {
        data: [],
        pagination: undefined,
      };
    }
    const result = await API.API_Calls.Store.getDeliveryAddressList({
      limit,
      offset,
      walletNumber: walletNumber,
    });
    if (result.withError) {
      dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
      return {
        data: [],
        pagination: request?.pagination,
      };
    } else {
      const newLocations = result.body?.customerDeliveryAddresses || [];
      console.log('newLocations', result);
      const locationsWithAddresses = newLocations.map((item) => {
        return {
          item: {
            ...item,
            locationName: item.locationName,
            address: item?.name,
          },
        };
      });

      return {
        data: locationsWithAddresses,
        pagination: {
          limit,
          offset,
          isCompleted: limit >= locationsWithAddresses?.length,
        },
      };
    }
  };
  const handleAddNewLocation = () => {
    marketplaceNavigate(
      MarketPlaceRoutesList.PHYSICAL.PHYSICAL_ADD_DELIVERY_ADDRESS,
      {
        fromLandingScreen: true,
      }
    );
  };

  const handleEdit = (selectedLocation) => {
    marketplaceNavigate(
      MarketPlaceRoutesList.PHYSICAL.PHYSICAL_ADD_DELIVERY_ADDRESS,
      {
        fromLandingScreen: true,
        selectedLocation,
      }
    );
  };

  const handleDeleteLocation = async (location) => {
    try {
      const result = await API.API_Calls.Store.deleteDeliveryAddress({
        id: location.id,
        walletNumber: walletNumber,
      }).catch((e) => e);
      await setDeliveryAddressHeaders();
      if (result.withError) {
        dispatch(SetToast(API.getErrorMessage(result.errorCode), 'danger'));
      } else {
        setVersion((prev) => prev + 1);
      }
    } catch (e) {
      setVersion((prev) => prev + 1);
      dispatch(SetToast(t('errorCodes.somethingWrong'), 'danger'));
    }
  };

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
    handleEdit,
    savedLocations,
    updatingDefaultLocation,
    handleDeleteLocation,
    flatListRef,
    addressCellActionLayout,
    addressContainerCellLayout,
    fromLandingScreen,
    version,
    infoModalRef,
    selectedItemForDelete,
    setSelectedItemForDelete,
    isLocationDefaultInUI,
    fetchData,
  };
};

export default useController;
