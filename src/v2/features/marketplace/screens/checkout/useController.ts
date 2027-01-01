
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/core';
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {DeviceEventEmitter} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import API from 'urpay/api';
import {
  SetIsTabsShowing,
  SetIsTabsTransparent,
  SetToast,
} from 'urpay/redux/redux.actions';
import {
  getDMPGiftModeProps,
  getUserAvailableBalance,
  getUserMobile,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';
import {
  addItemToCart,
  getCartWithCartTotal,
} from 'src/v2/features/marketplace/digital/util/cartUtil';
import {
  DeliveryAddressItemType,
  DMPCartTotalResponse,
  ERROR_CODE_CART_TOTAL_ZERO,
  GetDMPInquiryResItemType,
  InitiatePaymentReqType,
} from 'src/v2/features/marketplace/api/marketplace.types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import type {PromoObjectTypes} from './types';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {CartType} from 'src/v2/features/marketplace/util/types';
import uuid from 'react-native-uuid';
import {
  clearCorrelationId,
  setCorrelationId,
} from 'urpay/redux/redux.actions/MarketplaceCorrelationId';
import AppContext from 'urpay/utils/AppContext';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import api from 'urpay/api';
import useDefaultDeliveryAddress from 'src/v2/features/marketplace/physical/hooks/useDefaultDeliveryAddress';
import {
  endGiftMode,
  getGiftModeCachedData,
  getIsGiftMode,
  startGiftMode,
} from 'src/v2/features/marketplace/util';

const ERROR_CODE_ORDER_CANCELLED = ['E230818', 'E230000'];

const useController = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t} = useTranslation();
  const navigation = useNavigation();
  const routeParams = useRoute().params;
  const userMobile = useSelector(getUserMobile);
  const userWallets = useSelector(getUserWallets);
  const availableBalance = useSelector(getUserAvailableBalance);
  const giftMode = useSelector(getDMPGiftModeProps);
  const [cart, setCart] = useState({
    cart: [],
    cartTotal: {} as DMPCartTotalResponse,
  });
  const {hasDefaultDeliveryAddress, latitude, longitude, locationName} =
    useDefaultDeliveryAddress();
  const [submitting, setSubmitting] = React.useState(false);
  const [OTPData, setOTPData] = React.useState(null);
  const [selectedLocation, setSelectedLocation] =
    useState<DeliveryAddressItemType | null>(null);
  const exitPageRef = React.useRef(null);
  const promosRef = React.useRef<BottomSheetRef>(null);
  const itemsRef = React.useRef<BottomSheetRef>(null);
  const deliveryAddressessRef = React.useRef<BottomSheetRef>(null);
  const itemsToUpdateQuantities = React.useRef<{itemId: number} | null>(null);
  const updateItemQuantityDebounce = React.useRef<TimeoutID | null>(null);
  const removeItemModalRef = React.useRef(null);
  const itemIdToRemove = React.useRef<number | null>(null);

  const dispatch = useDispatch();
  const insufficientBalanceModalRef = React.useRef<BottomSheetRef>(null);
  const [promoObject, setPromoObject] = React.useState<PromoObjectTypes>({
    promoApplied: false,
    warningMessage: '',
    promoCodeValue: '',
  });
  const [amounts, setAmounts] = React.useState();
  const [loading, setLoading] = React.useState(true);
  const requestMoneyRef = React.useRef(null);
  const [expanded, setExpanded] = React.useState(false);
  const correlationId = useMemo(() => uuid.v1(), []);

  const cartType = useMemo(() => {
    return routeParams?.buyNow ? CartType.BuyNow : CartType.Normal;
  }, [routeParams]);

  const giftDetails = useMemo(
    () => routeParams?.giftDetails,
    [routeParams?.giftDetails]
  );
  const isGift = useMemo(
    () =>
      routeParams?.isGift ??
      giftMode?.isGiftMode ??
      getIsGiftMode(false) ??
      false,
    [giftMode, routeParams]
  );

  const isVirtual = useMemo(() => {
    return cart?.cart?.is_virtual ?? isGift ?? true;
  }, [cart, isGift]);
  const withAmount = isGift ? false : amounts?.total;

  const refreshData = useCallback(async () => {
    if (OTPData) {
      await cancelOrder();
    }
    setPromoObject({
      promoApplied: false,
      warningMessage: '',
      promoCodeValue: '',
    });
    const response = await fetchCartData();
    // Only clear a server-side coupon when one is actually applied.
    if (response?.cartTotal?.coupon_code) {
      await removePromoCodeReq();
    } else {
      // Reuse the totals already fetched by fetchCartData instead of an extra API call.
      setAmountsFromCartTotal(response?.cartTotal);
    }
  }, [OTPData]);

  useEffect(() => {
    refreshData();
  }, []);

  useEffect(() => {
    if (hasDefaultDeliveryAddress && selectedLocation === null) {
      setSelectedLocation({
        latitude,
        longitude,
        locationName,
      });
    }
  }, [hasDefaultDeliveryAddress]);
  const products = useMemo(() => {
    return cart.cart?.items || [];
  }, [cart]);

  const fetchCartData = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getCartWithCartTotal(cartType);
      setCart({
        cart: response?.cart || [],
        cartTotal: response?.cartTotal || ({} as DMPCartTotalResponse),
      });
      setLoading(false);
      return response;
    } catch (e) {
      setLoading(true);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  }, [dispatch, cartType]);

  const removePromoCodeReq = useCallback(async () => {
    try {
      const response = await API.API_Calls.Store.removePromoCode(
        {},
        {buy_now: cartType}
      );
      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }
      return response;
    } catch (e) {
      console.log('checkout removePromoCodeReq error', e);
    } finally {
      await getCartTotal().then();
    }
  }, [cartType, dispatch]);

  const itemsCount = useMemo(() => {
    return (
      products?.reduce((sum, product) => (sum += product?.qty ?? 0), 0) ?? 0
    );
  }, [products]);

  const handlePayAction = useCallback(async () => {
    if (amounts?.total > availableBalance) {
      insufficientBalanceModalRef.current?.open();
      return;
    }
    setSubmitting(true);
    try {
      dispatch(setCorrelationId(correlationId));
      const giftData = {
        occasion_code: giftMode?.giftOccasion?.code,
        occasion_description: t(giftMode?.giftOccasion?.phraseKey),
        banner_code: giftMode?.giftOccasion?.selectedCard?.code,
        phone_number: giftMode?.recieverDetails?.receiverPhoneNo,
        wallet_party_id: giftMode?.recieverDetails?.receiverPartyId,
        gift_message: giftMode?.giftMessage,
      };
      let initPaymentData: InitiatePaymentReqType = {
        sourceConusmerWalletNumber: userWallets[0].id,
        mobileNumber: userMobile,
        is_gift: isGift,
        gift_data: isGift === true ? giftData : undefined,
      };

      if (!isVirtual && !isGift) {
        initPaymentData = {
          ...initPaymentData,
          delivered_address: {
            latitude: selectedLocation?.latitude,
            longitude: selectedLocation?.longitude,
          },
        };
      }
      const res = await API.API_Calls.Store.initiatePayment(
        initPaymentData,
        {buy_now: cartType},
        correlationId
      );
      if (res.withError === true) {
        dispatch(clearCorrelationId());
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
        return Promise.reject();
      } else {
        setSubmitting(false);
        setOTPData(res.body);
        API.setHeaderData({
          otpToken: res?.body?.OTPToken,
          dmpSignature: res?.body?.signature,
        });
        navigation.navigate(MarketPlaceRoutesList.MARKETPLACE_OTP, {
          OTPData: res.body,
          isGift: isGift,
          buyNow: routeParams?.buyNow,
          isVirtual,
          selectedLocation: selectedLocation,
        });
      }
    } catch (e) {
      dispatch(clearCorrelationId());
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return Promise.reject();
    }
  }, [
    amounts,
    availableBalance,
    dispatch,
    correlationId,
    userWallets,
    userMobile,
    isVirtual,
    cartType,
    selectedLocation,
    navigation,
    routeParams?.buyNow,
  ]);

  const handleSendAsGift = useCallback(async () => {
    setLoading(true);
    startGiftMode(true);
    navigation.popToTop();
    navigation.navigate(PrivateRoutes.GIFT.INTRO, {
      screen: PrivateRoutes.GIFT.CONTACT_SELECTION,
      params: {enteredFromNormalStore: true},
    });
    setLoading(false);
  }, [navigation]);

  const cancelOrder = useCallback(async () => {
    setSubmitting(true);
    try {
      const cart = await API.API_Calls.Store.dmpCancelOrder({
        orderId: OTPData?.externalTransactionId,
      });
      if (cart.withError === true) {
        setSubmitting(false);
        if (!ERROR_CODE_ORDER_CANCELLED.includes(cart?.errorCode)) {
          dispatch(SetToast(API.getErrorMessage(cart.errorCode), 'danger'));
        }
      }
    } catch (e) {
      if (!ERROR_CODE_ORDER_CANCELLED.includes(e?.errorCode)) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    } finally {
      setSubmitting(false);
    }
  }, [OTPData]);

  const handleCloseScreen = useCallback(() => {
    if (isGift) {
      exitPageRef?.current?.openModal();
    } else {
      navigation.navigate(MarketPlaceRoutesList.CART);
      showTabs();
    }
  }, [navigation, isGift]);

  const onBackPress = useCallback(() => {
    const storeGift = getGiftModeCachedData();
    if (isGift && storeGift?.enteredFromNormalStore) {
      endGiftMode();
    }
  }, [isGift]);
  const openProductDetails = useCallback(() => {
    itemsRef.current?.open();
  }, [itemsRef]);

  const setAmountsFromCartTotal = useCallback(
    (cartTotal?: DMPCartTotalResponse | null) => {
      if (!cartTotal) {
        return;
      }
      setAmounts({
        total: cartTotal.grand_total,
        totalBeforeDiscount: cartTotal.subtotal,
        discount: cartTotal.discount_amount,
        currency: cartTotal.base_currency_code,
      });
    },
    []
  );

  const getCartTotal = useCallback(async () => {
    setLoading(true);
    try {
      const cartTotal = await API.API_Calls.Store.getDMPSplitCartTotal({
        buy_now: cartType,
      });
      setLoading(false);
      if (cartTotal.withError === true) {
        if (cartTotal.errorCode !== ERROR_CODE_CART_TOTAL_ZERO) {
          dispatch(
            SetToast(API.getErrorMessage(cartTotal.errorCode), 'danger')
          );
          return;
        }
      }
      const updatedTotal = {
        ...amounts,
        total: cartTotal?.body?.grand_total,
        totalBeforeDiscount: cartTotal?.body?.subtotal,
        discount: cartTotal?.body?.discount_amount,
        currency: cartTotal?.body?.base_currency_code,
      };
      setAmounts(updatedTotal);
      await DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.CART_UPDATED);
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  }, [cartType, setAmounts, isVirtual]);

  const onPromoCodeStatusUpdate = useCallback(
    (obj) => {
      setPromoObject(obj);
      if (obj.promoApplied) {
        getCartTotal().then();
      }
    },
    [getCartTotal, isVirtual]
  );

  const showTabs = useCallback(() => {
    dispatch(SetIsTabsShowing(true));
    dispatch(SetIsTabsTransparent(true));
  }, [isVirtual]);

  const handleEdit = useCallback(() => {
    navigation.navigate(
      MarketPlaceRoutesList.PHYSICAL.PHYSICAL_MANAGE_DELIVERY_ADDRESSES,
      {
        ...routeParams,
        selectedLocation: selectedLocation,
      }
    );
  }, [navigation, routeParams, selectedLocation]);

  const deliveryDetailsData = useMemo(
    () => [
      {
        id: 'delivery-header',
        title: t('UrpayStore.Checkout.Section3'),
        button: {
          label: t('Edit.Button'),
          iconName: 'Edit',
          onPress: handleEdit,
          iconSize: 18,
        },
      },
      {
        id: 'delivery-address',
        title: t('UrpayStore.Checkout.Label1'),
        subtitle: selectedLocation?.address,
      },
      {
        id: 'delivery-mobile',
        title: t('UrpayStore.Checkout.Label2'),
        subtitle: userMobile,
      },
    ],
    [t, handleEdit, userMobile]
  );

  const promoData: ICellViewProps[] = useMemo(() => {
    return [
      {
        id: 'price-before-discount',
        title: {key: 'Digitals.cart.price'},
        amount: amounts?.totalBeforeDiscount,
        amountColor: AppStylesV2.content_negative,
      },
      {
        id: 'promo-discount',
        title: {key: 'Digitals.cart.Promo'},
        subtitle: promoObject?.warningMessage,
        amount: amounts?.discount,
        amountColor: AppStylesV2.content_positive,
      },
      {
        id: 'total-price',
        title: {key: 'Digitals.cart.totalPrice'},
        amount: amounts?.total,
      },
    ];
  }, [amounts, AppStylesV2, promoObject]);
  const pureData = useMemo(() => {
    return [
      {
        id: 'total-amount',
        title: {key: 'neopStore.Checkout.Label1'},
        amount: amounts?.total,
        // currency: t('digitalMarketplace.sar'),
      },
      {
        id: 'total-amount',
        title: {key: 'neopStore.Checkout.Label2'},
        amount: amounts?.total,
        // currency: t('digitalMarketplace.sar'),
      },
    ];
  }, [amounts]);

  const sectionLabels = useMemo(
    () => ({
      delivery: {key: !loading ? 'neopStore.Delivery.Section1' : ""},
      promo: {key: !loading ? 'neopStore.Checkout.Section2' : ""},
      card: {key: !loading ? 'neopStore.Checkout.Section3' : ""},
    }),
    [loading]
  );

  const cardData = useMemo(() => {
    return loading
      ? []
      : promoObject?.promoApplied
      ? promoData
      : pureData;
  }, [loading, promoObject?.promoApplied, promoData, pureData]);

  const kidAction = useCallback(() => {
    requestMoneyRef.current?.open?.('top');
  }, []);

  const onCloseRequestMoney = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
  }, [navigation]);

  const applyPromoCodeApi = useCallback(
    async (promocode) => {
      try {
        setLoading(true);
        const response = await API.API_Calls.Store.applyPromoCode(
          {
            couponCode: promocode,
          },
          {buy_now: cartType}
        );
        if (response.withError === true) {
          setLoading(false);
          dispatch(
            SetToast(API.getErrorMessage(response.errorCode)?.message, 'danger')
          );
          setPromoObject({
            promoApplied: false,
            promoCodeValue: '',
            warningMessage: '',
          });
        } else {
          dispatch(SetToast(t('Digitals.Promo.Hint1'), 'success'));
          setPromoObject({
            promoApplied: true,
            promoCodeValue: promocode,
            warningMessage: response?.body?.warning_message,
          });
        }
      } catch (error) {
        setPromoObject({
          promoApplied: false,
          promoCodeValue: '',
          warningMessage: '',
        });
        if (error?.errorCode === 'E230923' || error?.errorCode === 'E230914') {
          dispatch(SetToast(error?.description, 'danger'));
        } else {
          dispatch(
            SetToast(API.getErrorMessage(error.errorCode)?.message, 'danger')
          );
        }
      } finally {
        setLoading(false);
      }
    },
    [cartType, dispatch, t]
  );
  const applyPromoCode = useCallback(
    async (promocode: GetDMPInquiryResItemType) => {
      if (!promocode || promocode.code === promoObject?.promoCodeValue) {
        promosRef.current?.close();
        return;
      }
      await applyPromoCodeApi(promocode.code);
      promosRef.current?.close();
    },
    [applyPromoCodeApi, promoObject?.promoCodeValue]
  );

  const showRemoveItemModal = React.useCallback((itemId: number) => {
    itemIdToRemove.current = itemId;
    removeItemModalRef.current?.openModal?.();
  }, []);

  const onItemQuantityLocallyChanged = React.useCallback(
    (itemId: number, newQty: number) => {
      if (!cart.cart || !cart.cartTotal) {
        return;
      }

      const updateItemQty = ({
        items,
        items_qty,
      }: {
        items: [{item_id: number; qty: number}];
        items_qty: number;
      }) => {
        const item = items?.find?.((_item) => _item.item_id === itemId);
        const restItems = items?.filter((_item) => _item.item_id !== itemId);
        let totalItemsQty = items_qty ?? 0;
        if (item && Array.isArray(restItems)) {
          totalItemsQty -= item.qty;
          item.qty = newQty;
          totalItemsQty += newQty;
        }
        return {item, totalItemsQty, restItems};
      };

      const updatedCartTotal = updateItemQty(cart.cartTotal);
      const updatedCart = updateItemQty(cart.cart);

      setCart({
        cart: {
          ...cart.cart,
          items_qty: updatedCart.totalItemsQty,
          items: [...updatedCart.restItems, updatedCart.item],
        },
        cartTotal: {
          ...cart.cartTotal,
          items_qty: updatedCartTotal.totalItemsQty,
          items: [...updatedCartTotal.restItems, updatedCartTotal.item],
        },
      });
    },
    [cart]
  );

  const onUpdateQuantity = React.useCallback(async () => {
    setLoading(true);
    const {items, id} = cart.cart ?? {};
    if (itemsToUpdateQuantities.current) {
      const itemsUpdateQueue = Object.keys(itemsToUpdateQuantities.current).map(
        (itemId) => {
          const itemQuantity = itemsToUpdateQuantities.current?.[itemId];
          const itemToUpdate = items?.find?.(
            (item) => item?.item_id?.toString() === itemId
          );
          if (id && itemToUpdate && itemQuantity) {
            return addItemToCart({
              sku: itemToUpdate.sku,
              quantity: itemQuantity,
              cart: cart.cart,
            });
          }
          return null;
        }
      );
      try {
        if (itemsUpdateQueue.length > 0) {
          await Promise.allSettled(itemsUpdateQueue);
        }
      } finally {
        itemsToUpdateQuantities.current = null;
        setLoading(false);
      }
    }
  }, [cart]);

  const onItemQuantityChanged = React.useCallback(
    (itemId: number, newQty: number) => {
      if (loading) {
        return;
      }
      if (newQty === 0) {
        showRemoveItemModal(itemId);
        return;
      }
      onItemQuantityLocallyChanged(itemId, newQty);
      if (itemsToUpdateQuantities.current === null) {
        itemsToUpdateQuantities.current = {[itemId]: newQty};
      } else {
        itemsToUpdateQuantities.current[itemId] = newQty;
      }
      if (updateItemQuantityDebounce.current) {
        clearTimeout(updateItemQuantityDebounce.current);
      }
      updateItemQuantityDebounce.current = setTimeout(() => {
        onUpdateQuantity();
      }, 512);
    },
    [
      onItemQuantityLocallyChanged,
      onUpdateQuantity,
      loading,
      showRemoveItemModal,
    ]
  );
  return {
    t,
    styles,
    AppStylesV2,
    products,
    openProductDetails,
    handleCloseScreen,
    amounts,
    submitting,
    handlePayAction,
    onPromoCodeStatusUpdate,
    loading,
    promoObject,
    promoData,
    pureData,
    sectionLabels,
    cardData,
    insufficientBalanceModalRef,
    itemsCount,
    requestMoneyRef,
    exitPageRef,
    kidAction,
    onCloseRequestMoney,
    cartType,
    expanded,
    setExpanded,
    handleEdit,
    deliveryDetailsData,
    isVirtual,
    removePromoCodeReq,
    withAmount,
    promosRef,
    itemsRef,
    deliveryAddressessRef,
    handleSendAsGift,
    onBackPress,
    applyPromoCode,
    setPromoObject,
    onItemQuantityChanged,
    onItemQuantityLocallyChanged,
    showRemoveItemModal,
    removeItemModalRef,
    selectedLocation,
    setSelectedLocation,
  };
};
export default useController;
