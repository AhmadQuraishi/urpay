//@flow
import {useNavigation, useRoute} from '@react-navigation/core';
import {useCallback, useState, useEffect, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';

import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {initialPlaceHolders} from 'src/v2/features/marketplace/digital/util';
import API from 'urpay/api';
import {useTheme} from 'src/Theme/useTheme';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'src/redux/redux.selectors';
import {ProductSourceType} from 'src/v2/features/marketplace/api/marketplace.types';
import {formatToISODate} from 'src/v2/features/marketplace/digital/util';

const useController = () => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const routeParams = useRoute().params;
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const walletNumber = useSelector(getUserWallets)[0].id;

  const [orderDetails, setOrderDetails] = useState({
    ...(routeParams?.order || {}),
    items: initialPlaceHolders,
  });
  const [loading, setLoading] = useState(false);
  const [eligibleItems, setEligibleItems] = useState([]);
  const [selectedItemIds, setSelectedItemIds] = useState([]);
  const [ineligibleItems, setIneligibleItems] = useState([]);
  const [eligibleMerchants, setEligibleMerchants] = useState([]);
  const [returnEligibilityToken, setReturnEligibilityToken] = useState('');
  const [locationDetails, setLocationDetails] = useState({
    latitude: '',
    longitude: '',
  });

  const initialLoadComplete = useRef(false);

  const selectedItems = orderDetails.physicalItems?.filter((item) =>
    selectedItemIds.includes(item?.serial_number?.toString())
  );

  const isAllSelected =
    selectedItemIds?.length > 0 &&
    selectedItemIds?.length === orderDetails?.physicalItems?.length;

  const toggleSelectAll = useCallback(() => {
    setSelectedItemIds(
      isAllSelected
        ? []
        : orderDetails.physicalItems.map((item) =>
            item?.serial_number?.toString()
          )
    );
  }, [isAllSelected, orderDetails.physicalItems]);

  const toggleItemSelection = useCallback((serialNumber) => {
    setSelectedItemIds((prev) =>
      prev.includes(serialNumber)
        ? prev.filter((id) => id !== serialNumber)
        : [...prev, serialNumber]
    );
  }, []);

  const transformToUIFormat = useCallback((apiItem, originalItem) => {
    return {
      ...originalItem,
      name: apiItem.name,
      sku: apiItem.sku,
      type: apiItem.type,
      image_url: apiItem.imageUrl,
      quantity: apiItem.quantity,
      discount_amount: apiItem.discountAmount,
      row_total: apiItem.rowTotal,
      sub_total: apiItem.subTotal,
      item_id: Number.parseInt(apiItem.itemId, 10),
      original_price: apiItem.originalPrice,
      discounted_price: apiItem.discountPrice,
      item_status: apiItem.itemStatus,
      seller_name: apiItem.sellerName,
      serial_number: apiItem.serialNumber,
      media_gallery_entries: JSON.parse(apiItem.mediaGalleryEntries || '[]'),
      estimate_delivery: apiItem.shipmentDeliveryDate,
    };
  }, []);

  const formatItemsForRequest = useCallback((items) => {
    const returnItems = {};

    // Group items by seller name
    items.forEach((item) => {
      if (!Array.isArray(returnItems[item.seller_name])) {
        returnItems[item.seller_name] = [];
      }

      returnItems[item.seller_name].push({
        itemId: item?.item_id?.toString(),
        name: item.name,
        sku: item.sku,
        type: item.type,
        quantity: item.quantity,
        originalPrice: item.original_price,
        discountAmount: item.discount_amount,
        discountPrice: item.discounted_price,
        rowTotal: item.row_total,
        subTotal: item.sub_total || '0',
        itemStatus: item.item_status,
        sellerName: item.seller_name,
        imageUrl: item.image_url,
        serialNumber: item.serial_number,
        mediaGalleryEntries: JSON.stringify(item.media_gallery_entries),
        shipmentDeliveryDate: item?.estimate_delivery?.toString() || '',
      });
    });

    const firstItem = items[0] || {};
    const {latitude = '', longitude = '', partner_name = ''} = firstItem;
    setLocationDetails({latitude, longitude});

    return Object.keys(returnItems).map((partnerName) => ({
      partner: partner_name,
      latitude: latitude || '',
      longitude: longitude || '',
      items: returnItems[partnerName],
    }));
  }, []);

  const checkReturnEligibility = useCallback(
    async (items) => {
      try {
        setLoading(true);

        const payload = {
          walletNumber,
          orderId: orderDetails?.increment_id?.toString(),
          createdAt: formatToISODate(orderDetails.created_at),
          status: orderDetails.status,
          merchants: formatItemsForRequest(items),
        };

        const response =
          await API.API_Calls.Store.checkReturnEligibility(payload);
        if (response?.dmpReturnEligibilityToken) {
          setReturnEligibilityToken(response?.dmpReturnEligibilityToken);
        }
        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return [];
        }

        const eligible =
          response.body?.itemsReturnEligible?.merchants?.flatMap(
            (merchant) => merchant.items
          ) || [];

        const eligibleWithOriginalData = eligible.map((apiItem) => {
          const originalItem = items.find(
            (item) => item?.serial_number?.toString() === apiItem.serialNumber
          );
          return transformToUIFormat(apiItem, originalItem);
        });

        const eligibleItemIds = eligible.map((item) => item.serialNumber);
        const ineligible = items.filter(
          (item) => !eligibleItemIds.includes(item?.serial_number?.toString())
        );

        // Update state
        setEligibleItems(eligibleWithOriginalData);
        setEligibleMerchants(
          response.body?.itemsReturnEligible?.merchants || []
        );
        setIneligibleItems(ineligible);

        if (eligible.length === 0) {
          dispatch(
            SetToast(
              t(
                'UrpayStore.NoRe.ErrorMsg',
                "Sorry, you can't request a return for this order."
              ),
              'danger'
            )
          );
        }

        return eligibleWithOriginalData;
      } catch (error) {
        dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
        setIneligibleItems(items);

        if (eligibleItems.length === 0) {
          dispatch(
            SetToast(
              t(
                'UrpayStore.NoRe.ErrorMsg',
                "Sorry, you can't request a return for this order."
              ),
              'danger'
            )
          );
        }
        return [];
      } finally {
        setLoading(false);
      }
    },
    [walletNumber, orderDetails, formatItemsForRequest, transformToUIFormat]
  );

  const getOrderDetails = useCallback(
    async (orderIncrementId) => {
      try {
        setLoading(true);

        let currentOrder = routeParams?.order || {items: []};

        // Fetch order details if not provided in route params
        if (!currentOrder.items?.length) {
          const response = await API.API_Calls.Store.getDMPOrderHistoryDetail({
            incrementId: orderIncrementId,
          });
          if (response.body) currentOrder = response.body;
        }

        // Filter physical items
        const physicalItems = currentOrder.items.filter(
          (item) => item.type !== ProductSourceType.Digital
        );

        if (physicalItems?.length > 0) {
          setOrderDetails((prevDetails) => ({
            ...prevDetails,
            ...currentOrder,
            physicalItems,
          }));

          await checkReturnEligibility(physicalItems);
        } else {
          setOrderDetails((prev) => ({...prev, physicalItems: []}));
        }
      } catch (error) {
        dispatch(SetToast(API.getErrorMessage(error), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [dispatch, routeParams?.order, checkReturnEligibility]
  );

  const onConfirmPressed = useCallback(async () => {
    try {
      setLoading(true);
      // Filter merchants to only include selected items
      const filteredMerchants = eligibleMerchants
        .map((merchant) => ({
          latitude: locationDetails.latitude.toString(),
          longitude: locationDetails.longitude.toString(),
          ...merchant,
          items: merchant.items.filter((item) =>
            selectedItemIds.includes(item.serialNumber.toString())
          ),
        }))
        .filter((merchant) => merchant.items.length > 0);

      const payload = {
        walletNumber,
        orderId: orderDetails?.increment_id?.toString(),
        merchants: filteredMerchants,
      };
      API.setHeaderData({dmpReturnEligibilityToken: returnEligibilityToken});
      const response = await API.API_Calls.Store.submitReturnRequest(payload);

      if (response.withError) {
        throw new Error(response.errorCode);
      }

      if (response.body) {
        navigation.navigate(
          MarketPlaceRoutesList.PHYSICAL.PHYSICAL_RETURN_SUCCESS,
          {
            order: orderDetails,
            cartEnabled: true,
          }
        );
      }
    } catch (error) {
      dispatch(SetToast(API.getErrorMessage(error), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [
    selectedItemIds,
    walletNumber,
    orderDetails,
    navigation,
    eligibleItems,
    eligibleMerchants,
    returnEligibilityToken,
  ]);

  useEffect(() => {
    if (orderDetails?.increment_id && !initialLoadComplete.current) {
      initialLoadComplete.current = true;
      getOrderDetails(orderDetails.increment_id);
    }
  }, [getOrderDetails]);

  return {
    t,
    onConfirmPressed,
    AppStylesV2,
    loading,
    eligibleItems,
    ineligibleItems,
    selectedItemIds,
    toggleItemSelection,
    toggleSelectAll,
    isAllSelected,
    selectedItems,
    orderDetails,
  };
};

export default useController;
