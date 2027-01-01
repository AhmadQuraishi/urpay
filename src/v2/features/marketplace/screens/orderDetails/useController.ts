import {useNavigation, useRoute, useFocusEffect} from '@react-navigation/core';
import React, {useCallback, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {DeviceEventEmitter} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  MediaGalleryEntryRole,
  ERROR_CODE_CART_TOTAL_ZERO,
} from 'src/v2/features/marketplace/api/marketplace.types';
import useCartButton from 'src/v2/features/marketplace/hooks/useCartButton';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {
  CART_ASYNC_STORAGE_KEY,
  formateDate,
  getImagePathForType,
  initialPlaceHolders,
} from 'src/v2/features/marketplace/digital/util';
import API from 'urpay/api';
import {
  SetCartTotalItems,
  SetDMPSplitCartId,
  SetToast,
} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils/index';
import {
  addOrIncrementItemQuantity,
  getCart,
} from 'src/v2/features/marketplace/digital/util/cartUtil';
import AppContext from 'urpay/utils/AppContext';
import {useTheme} from 'src/Theme/useTheme';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {getUserAddress} from 'src/v2/features/marketplace/digital/util';
import _ from 'lodash';
import {MarketplaceProductType} from 'src/v2/features/marketplace/api/marketplace.types';
import {getDMPGiftModeProps} from 'urpay/redux/redux.selectors';
import {ICellViewProps} from 'src/v2/components/molecules/cellView';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
export const ERROR_CODES_ITEM_NOT_AVAILABLE = [
  'E230305',
  'E230603',
  'E230501',
  'E230609',
];

const useController = () => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const routeParams = useRoute().params;
  const navigation = useNavigation();
  const cartEnabled = routeParams?.cartEnabled;
  const cartButton = useCartButton();
  const order = routeParams?.order;
  const [orderDetails, setOrderDetails] = React.useState({
    items: initialPlaceHolders,
  });
  const [productNames, setProductNames] = React.useState([]);
  const [serialNumber, setSerialNumber] = React.useState('');
  const [partnerName, setPartnerName] = React.useState('');
  const dispatch = useDispatch();
  const unavailableItemsRef = React.useRef<BottomSheetRef>(null);
  const existingCartRef = React.useRef<BottomSheetRef>(null);
  const requestTypeRef = React.useRef<BottomSheetRef>(null);
  const [reOrderingItemId, setReorderingItemId] = React.useState(null);
  const [reorderLoader, setReorderLoader] = React.useState(false);
  const [deliveryLocation, setDeliveryLocation] = React.useState('');
  const [requestTypes, setRequestTypes] = useState([]);
  const [purePhysicalItems, setPurePhysicalItems] = React.useState([]);
  const giftMode = useSelector(getDMPGiftModeProps);
  React.useEffect(() => {
    const types = [
      {
        icon: 'Dispute',
        label: t('RaiseDispute.IconicButton', 'Raise Dispute'),
        iconBgColor: AppStylesV2.secondary_pink,
        onPress: () => {
          requestTypeRef.current.close();
          navigation.navigate(PrivateRoutes.HELP_AND_SUPPORT.HELP_AND_SUPPORT);
        },
      },
    ];

    if (orderDetails.physicalItems?.length > 0) {
      types.push({
        icon: 'calendar-new',
        label: t('ReturnItems.IconicButton', 'Return Items'),
        iconBgColor: AppStylesV2.primary_turquoise,
        onPress: () => {
          requestTypeRef.current.close();
          navigation.navigate(
            MarketPlaceRoutesList.PHYSICAL.PHYSICAL_RETURN_ITEMS,
            {
              order: {
                ...orderDetails,
                items: purePhysicalItems,
              },
            }
          );
        },
      });
    }

    setRequestTypes(types);
  }, [orderDetails, t, navigation]);

  const getOrderDetails = useCallback(async (orderIncrementId: string) => {
    const flattenOrderItems = (orderItems: any[]) => {
      if (
        !orderItems?.items ||
        orderItems.items.length === 0 ||
        orderItems.items.some((item) => item.placeholder)
      ) {
        return {
          physicalItems: initialPlaceHolders,
          digitalItems: initialPlaceHolders,
        };
      }

      const physicalItems = [];
      const digitalItems = [];
      const physicalItemsByShipment = {};

      orderItems.items?.forEach((item) => {
        const vouchers = Array.isArray(item.vouchers_items)
          ? item.vouchers_items
          : [];

        if (item.type === MarketplaceProductType.Virtual) {
          if (vouchers.length > 0) {
            vouchers.forEach((voucher, index) => {
              digitalItems.push({
                ...item,
                item_id: `${item.item_id}_${index}`,
                quantity: 1,
                row_total: item.discounted_price || item.original_price,
                sub_total: item.discounted_price || item.original_price,
                voucher_details: voucher,
              });
            });
          } else {
            digitalItems.push({
              ...item,
              vouchers_items: [],
              quantity: item.quantity || 1,
            });
          }
        } else {
          const shipmentKey = item.shipment_number || 'no_shipment';

          if (!physicalItemsByShipment[shipmentKey]) {
            physicalItemsByShipment[shipmentKey] = {
              ...item,
              groupedItems: [],
              quantity: 0,
              row_total: 0,
              sub_total: 0,
            };
          }

          const singleItem = {
            ...item,
            quantity: 1,
            row_total: item.row_total,
            sub_total: item.sub_total,
            item_id: item.item_id.toString(),
          };

          physicalItemsByShipment[shipmentKey].groupedItems.push(singleItem);
          physicalItemsByShipment[shipmentKey].quantity += 1;
          physicalItemsByShipment[shipmentKey].row_total +=
            singleItem.row_total;
          physicalItemsByShipment[shipmentKey].sub_total +=
            singleItem.sub_total;

          if (item?.delivered_address_label) {
            setDeliveryLocation(item?.delivered_address_label);
          } else {
            getDeliveryLocation(item?.latitude, item?.longitude);
          }
        }
      });
      const physicalProducts = orderItems.items.filter(
        (item) =>
          item.type !== MarketplaceProductType.Virtual && !item.placeholder
      );
      setPurePhysicalItems(physicalProducts);
      return {
        physicalItems: Object.values(physicalItemsByShipment),
        digitalItems,
      };
    };
    try {
      setOrderDetails({
        items: initialPlaceHolders,
        physicalItems: initialPlaceHolders,
        digitalItems: initialPlaceHolders,
      });

      const response = await API.API_Calls.Store.getDMPOrderHistoryDetail({
        incrementId: orderIncrementId,
      });
      if (response.body !== null) {
        const {physicalItems, digitalItems} = flattenOrderItems({
          ...response.body,
        });

        setOrderDetails({
          ...response.body,
          physicalItems,
          digitalItems,
        });
        setProductNames(response.body?.items?.map((item) => item.name));
        let serialNumbers = '';
        response.body?.items?.map((item, orderIndex) =>
          item.vouchers_items?.map((voucher, voucherIndex) => {
            serialNumbers +=
              voucher?.serial_number +
              (item?.vouchers_items?.length - 1 === voucherIndex &&
              response.body?.items?.length - 1 === orderIndex
                ? ''
                : '\n');
          })
        );
        setSerialNumber(serialNumbers);
        setPartnerName(response.body?.items?.map((item) => item.partner_name));
      }

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }
    } catch (error) {
      dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      setOrderDetails({
        items: initialPlaceHolders,
      });

      getOrderDetails(order?.increment_id);
    }, [getOrderDetails, order?.increment_id])
  );

  const reOrderItem = useCallback(
    async (item) => {
      try {
        setReorderingItemId(item.item_id);
        await addOrIncrementItemQuantity(item.sku, 1, false).catch((e) => {
          throw e;
        });
        DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.CART_UPDATED);
        navigation.navigate(MarketPlaceRoutesList.CART);
      } catch (err) {
        if (ERROR_CODES_ITEM_NOT_AVAILABLE.includes(err.errorCode)) {
          unavailableItemsRef.current.open();
        } else {
          dispatch(SetToast(API.getErrorMessage(err.errorCode), 'danger'));
        }
      } finally {
        setReorderingItemId(null);
      }
    },
    [unavailableItemsRef]
  );
  const onRLeftIconPress = useCallback(() => {
    requestTypeRef.current.open();
  }, []);

  const reOrderAll = useCallback(() => {
    getTotalCartItemsQty()
      .then((res) => {
        let cartTotal = res?.body?.items_qty;
        if (typeof cartTotal !== 'number') {
          cartTotal = Number.parseFloat(cartTotal);
          if (isNaN(cartTotal)) {
            throw new Error(
              'The response is not a number. Cart total:' + cartTotal
            );
          }
        }
        if (cartTotal > 0) {
          existingCartRef.current.open();
        } else {
          reorderCart(orderDetails?.increment_id, true).then();
        }
      })
      .catch(() => {
        createLoadCart().then(() => {
          reorderCart(orderDetails?.increment_id, true).then();
        });
      });
  }, [existingCartRef, orderDetails, reorderCart, createLoadCart]);

  const getTotalCartItemsQty = useCallback(async () => {
    try {
      setReorderLoader(true);
      const cartTotal = await API.API_Calls.Store.getDMPSplitCartTotal();
      if (cartTotal.withError === true) {
        if (cartTotal.errorCode === ERROR_CODE_CART_TOTAL_ZERO) {
          dispatch(SetCartTotalItems(0));
        } else {
          dispatch(
            SetToast(API.getErrorMessage(cartTotal.errorCode), 'danger')
          );
        }
      } else {
        return cartTotal;
      }
    } catch (e) {
      if (e.errorCode === ERROR_CODE_CART_TOTAL_ZERO) {
        dispatch(SetCartTotalItems(0));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    } finally {
      setReorderLoader(false);
    }
  }, []);

  const reorderCart = useCallback(
    async (order_id: string, clear_cart: boolean) => {
      try {
        setReorderLoader(true);
        API.API_Calls.Store.postCartReorder({
          order_id,
          clear_cart,
          gift_cart: giftMode?.isGiftMode ? '1' : '0',
        })
          .then(async (res) => {
            setReorderLoader(false);
            if (res.withError === true) {
              // existingCartRef.current?.close();
              dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
              return;
            }
            const unavailableItemNames = res?.body?.unavailable_items?.map(
              (item) => item?.name
            );

            const insufficientItemsArray = res?.body?.insufficient_quantity;

            dispatch(SetDMPSplitCartId(res?.body?.quote_id)); //set new cart id

            if (
              Array.isArray(insufficientItemsArray) &&
              insufficientItemsArray.length > 0
            ) {
              AppContext.put(
                CART_ASYNC_STORAGE_KEY.REORDER_INSUFFICIENT_ITEMS,
                insufficientItemsArray,
                true
              );
            }

            const unavailableItems = getUnavailableItemsWithImages(
              orderDetails?.items,
              unavailableItemNames
            );

            if (clear_cart) {
              AppContext.delete(
                CART_ASYNC_STORAGE_KEY.REORDER_UNAVAILABLE_ITEMS,
                true
              );
            }

            if (
              Array.isArray(unavailableItems) &&
              unavailableItems.length > 0
            ) {
              AppContext.put(
                CART_ASYNC_STORAGE_KEY.REORDER_UNAVAILABLE_ITEMS,
                unavailableItems,
                true
              );
            }

            await getCart();
            navigation.navigate(MarketPlaceRoutesList.CART, {
              orderedTotalPrice: order?.grand_total,
            });
          })
          .catch((e) => {
            // existingCartRef.current?.close();
            if (ERROR_CODES_ITEM_NOT_AVAILABLE.includes(e?.errorCode)) {
              unavailableItemsRef.current.open();
              return;
            }
            dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
          });
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      } finally {
        setReorderLoader(false);
        existingCartRef.current?.close();
      }
    },
    [orderDetails?.items, order?.grand_total]
  );

  const getUnavailableItemsWithImages = useCallback(
    (orderedItems, unavailableItemNames) => {
      return orderedItems
        .filter((item) => unavailableItemNames.includes(item.name))
        .map((item) => ({
          name: item.name,
          image_url: getImagePathForType(
            item.media_gallery_entries,
            MediaGalleryEntryRole.Thumbnail
          ),
        }));
    },
    []
  );

  const createLoadCart = useCallback(async () => {
    setReorderLoader(true);
    try {
      const cart = await API.API_Calls.Store.loadCreateDMPSplitCart({
        purpose: 'dmpSplitCart',
      });
      if (cart.withError === true) {
        setReorderLoader(false);
        dispatch(SetToast(API.getErrorMessage(cart.errorCode), 'danger'));
      } else {
        dispatch(SetDMPSplitCartId(cart?.body?.quote_id));
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
    } finally {
      setReorderLoader(false);
    }
  }, []);

  const getDeliveryLocation = useCallback(async (lat, lng) => {
    try {
      if (!(_.isEmpty(lat) && _.isEmpty(lng))) {
        const address = await getUserAddress(lat, lng);
        setDeliveryLocation(address);
      }
    } catch (error) {
      console.error('Error getting delivery location:', error);
    }
  }, []);

  const isPartiallyRefunded = React.useMemo(() => {
    const normalizedStatus =
      order?.status?.toLowerCase().replace(/[^a-z0-9]/g, '') || '';
    return (
      normalizedStatus === 'onlinepartrefunded' ||
      normalizedStatus === 'offlinepartrefunded'
    );
  }, [order?.status]);

  const getFormattedTotalAmount = React.useCallback(() => {
    if (!orderDetails?.grand_total) {
      return '0.00';
    }

    const grandTotal = parseFloat(orderDetails.grand_total);
    if (isPartiallyRefunded && orderDetails?.refund_amount) {
      const refundAmount = parseFloat(orderDetails.refund_amount);
      const finalTotal = grandTotal - refundAmount;
      if (isNaN(finalTotal)) {
        return Util.Functions.MoneyFormat(grandTotal) || '0.00';
      }
      return `${finalTotal}`;
    }

    return `${grandTotal}`;
  }, [
    orderDetails?.grand_total,
    orderDetails?.refund_amount,
    isPartiallyRefunded,
  ]);
  const disableReorderInGiftMode = useMemo(
    () => orderDetails?.is_virtual === 0 && giftMode?.isGiftMode,
    [orderDetails, giftMode]
  );

  const orderDetailsData: ICellViewProps[] = useMemo(() => {
    const data: ICellViewProps[] = [];

    // Always add Order ID
    data.push({
      id: 'PastOrders.OrderId',
      title: t('PastOrders.OrderId', 'Order ID'),
      subtitle: `#${order?.increment_id}`,
    });

    // Conditionally add Serial Number
    if (serialNumber) {
      data.push({
        id: 'PastOrders.SerialNumber',
        title: t('PastOrders.SerialNumber', 'Serial Number'),
        subtitle: serialNumber,
      });
    }

    // Conditionally add Delivery location
    if (orderDetails?.physicalItems?.length > 0) {
      data.push({
        id: 'UrpayStore.OrderDets.Label5',
        title: t('UrpayStore.OrderDets.Label5', 'Delivery location'),
        subtitle: deliveryLocation,
      });
    }

    // Always add Order Date
    data.push({
      id: 'PastOrders.OrderDate',
      title: t('PastOrders.OrderDate', 'Order Date'),
      subtitle: formateDate(order.created_at, 'order'),
    });

    // Conditionally add Distributed by
    if (orderDetails?.physicalItems?.length > 0) {
      data.push({
        id: 'DigitalPro.Tech.Label5',
        title: t('DigitalPro.Tech.Label5', 'Distributed by'),
        subtitle: partnerName,
      });
    }

    return data;
  }, [deliveryLocation, order, orderDetails, partnerName, serialNumber, t]);

  const paymentDetailsData: ICellViewProps[] = useMemo(() => {
    const data: ICellViewProps[] = [];
    if (orderDetails?.base_discount_amount !== 0) {
      data.push({
        id: 'Digitals.Payment.Label1',
        title: {key: 'Digitals.Payment.Label1'},
        amount: `${Util.Functions.MoneyFormat(orderDetails?.base_subtotal)}`,
        amountColor: AppStylesV2.content_body,
      });
      data.push({
        id: 'Digitals.Discount',
        title: {key: 'Digitals.Discount'},
        amount: `-${Util.Functions.MoneyFormat(
          orderDetails?.base_discount_amount
        )}`,
        amountColor: AppStylesV2.content_positive,
      });
    }

    data.push({
      id: 'Digitals.Payment.Label4',
      title: {key: 'Digitals.Payment.Label4'},
      amount: getFormattedTotalAmount(),
      amountColor: AppStylesV2.content_body,
    });

    return data;
  }, [getFormattedTotalAmount, orderDetails, t]);
  return {
    t,
    productNames,
    serialNumber,
    partnerName,
    reOrderingItemId,
    incrementId: order?.increment_id,
    giftMode,
    disableReorderInGiftMode,
    orderDetailsData,
    paymentDetailsData,
    cartButton,
    cartEnabled,
    order,
    reorderLoader,
    orderDetails,
    existingCartRef,
    unavailableItemsRef,
    requestTypeRef,
    navigation,
    requestTypes,
    AppStylesV2,
    deliveryLocation,
    reOrderItem,
    reOrderAll,
    reorderCart,
    onRLeftIconPress,
    getDeliveryLocation,
    getFormattedTotalAmount,
  };
};

export default useController;
