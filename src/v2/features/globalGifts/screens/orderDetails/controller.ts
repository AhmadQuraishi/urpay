import {useCallback, useEffect, useMemo, useState} from 'react';
import {useRoute} from '@react-navigation/core';
import API from 'urpay/api';
import type {GiftsendaGiftOfferingDetails, GiftsendaOrderResource, GiftsendaOrderStatus} from 'src/v2/features/globalGifts/api/types';
import {parseImages} from 'src/v2/features/globalGifts/utils';
import type {IFeaturedProduct} from 'src/v2/features/globalGifts/components/FeaturedProductCard';
import type {IReceiverDetailsValues} from 'src/v2/features/globalGifts/screens/receiverDetails/controller';
import { Util } from 'urpay/utils/index';

export type GiftTrackingStatus = 'AWAITING_ACCEPTANCE' | 'ACCEPTED' | 'DELIVERED';

export const TRACKING_STATUS_BY_ORDER_STATUS: Partial<Record<GiftsendaOrderStatus, GiftTrackingStatus>> = {
  INITIATED: 'AWAITING_ACCEPTANCE',
  PENDING: 'AWAITING_ACCEPTANCE',
  AWAITING_ACCEPTANCE: 'AWAITING_ACCEPTANCE',
  GIFT_ACCEPTED: 'ACCEPTED',
  DELIVERED: 'DELIVERED',
};

const GIFT_TRACKING_PROGRESS: Record<GiftTrackingStatus, number> = {
  AWAITING_ACCEPTANCE: 21,
  ACCEPTED: 52,
  DELIVERED: 100,
};

// Position (0-100) of each of the three dots on the progress bar.
export const GIFT_TRACKING_DOTS = [0, 50, 100];

type TrackingTheme = {
  textColor: 'border_secondary' | 'content_accent' | 'content_positive';
  fillColor: 'border_secondary' | 'border_accent' | 'border_positive';
  iconName: string;
};

const GIFT_TRACKING_THEME: Record<GiftTrackingStatus, TrackingTheme> = {
  AWAITING_ACCEPTANCE: {
    textColor: 'border_secondary',
    fillColor: 'border_secondary',
    iconName: 'Clock',
  },
  ACCEPTED: {
    textColor: 'content_accent',
    fillColor: 'border_accent',
    iconName: 'mpBoxV2',
  },
  DELIVERED: {
    textColor: 'content_positive',
    fillColor: 'border_positive',
    iconName: 'mpBoxV2',
  },
};
//here tamimi
const GIFT_TRACKING_STATUS_LABEL: Record<GiftTrackingStatus, {key: string}> = {
  AWAITING_ACCEPTANCE: {key: 'AwaitingAcceptance.GiftStatus'},
  ACCEPTED: {key: 'GiftAccepted.GiftStatus'},
  DELIVERED: {key: 'DelivDelivered.Status'},
};

const EMPTY_PRODUCT: IFeaturedProduct = {
  id: '',
  imageUrl: '',
  titleLabel: '',
  categoryLabel: '',
  priceLabel: {key: 'neopGlobalGifts.Price.Title'},
  amount: 0,
  currency: 'SAR',
};

const EMPTY_RECEIVER: IReceiverDetailsValues = {
  firstName: '',
  lastName: '',
  mobileNumber: '',
  country: '',
  state: '',
  city: '',
  streetName: '',
  postalCode: '',
};

const useController = () => {
  const {params} = useRoute<any>();

  const rawOrderId: string | undefined = params?.orderId;
  const apiOrderId = rawOrderId?.replace(/^#/, '');

  const [order, setOrder] = useState<GiftsendaOrderResource | undefined>();

  const [isLoading, setIsLoading] = useState(!!apiOrderId);

  useEffect(() => {
    if (!apiOrderId) {
      setIsLoading(false);
      return;
    }
    let cancelled = false;
    setIsLoading(true);
    API.API_Calls.GlobalGifts.getOrders({limit: 1, offset: 0, orderId: apiOrderId})
      .then(response => {
        if (!cancelled && !response.withError) {
          setOrder(response.body?.orders?.find(item => item.orderId === apiOrderId));
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [apiOrderId]);

  const productId = order?.orderDetails?.productId;
  const [productInfo, setProductInfo] = useState<GiftsendaGiftOfferingDetails>();

  // The product id comes from the order; the product API supplies image, name and description.
  useEffect(() => {
    if (!productId) {
      return;
    }
    let cancelled = false;
    API.API_Calls.GlobalGifts.getProductDetails({id: Number(productId)})
      .then(response => {
        if (!cancelled && !response.withError) {
          setProductInfo(response.body?.data);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [productId]);

  const routeProduct: IFeaturedProduct = params?.product ?? EMPTY_PRODUCT;
  const product: IFeaturedProduct = useMemo(
    () => ({
      ...routeProduct,
      imageUrl:
        parseImages(productInfo?.images)[0] ?? routeProduct.imageUrl,
      titleLabel: productInfo?.name ?? routeProduct.titleLabel,
      categoryLabel: productInfo?.description ?? routeProduct.categoryLabel,
      amount: order?.orderDetails?.vendorPrice ?? routeProduct.amount,
      shipping: order?.orderDetails?.vendorShippingFees ?? routeProduct.shipping,
    }),
    [routeProduct, productInfo, order]
  );
  const receiver: IReceiverDetailsValues = useMemo(
    () =>
      order
        ? {
            firstName: order.recipientDetails?.firstName ?? '',
            lastName: order.recipientDetails?.lastName ?? '',
            mobileNumber: order.recipientDetails?.phone ?? '',
            country: order.shippingAddress?.country ?? '',
            state: order.shippingAddress?.state ?? '',
            city: order.shippingAddress?.city ?? '',
            streetName: order.shippingAddress?.street ?? '',
            postalCode: order.shippingAddress?.zip ?? '',
          }
        : params?.receiver ?? EMPTY_RECEIVER,
    [order, params?.receiver]
  );
  const orderId: string = order?.orderId ? `#${order.orderId}` : rawOrderId ?? '';
  const orderDate: string = params?.orderDate ?? '';
  const trackingUpdatedAt: string | undefined = (order?.createAndUpdateDetails?.updateDate
    ? Util.Functions.DateTimeFormat(order.createAndUpdateDetails.updateDate,true)
    : undefined);
  const trackingStatus: GiftTrackingStatus =
    (order?.status && TRACKING_STATUS_BY_ORDER_STATUS[order.status]) ||
    params?.trackingStatus ||
    'AWAITING_ACCEPTANCE';

  const [isGiftTrackingExpanded, setIsGiftTrackingExpanded] = useState(true);

  const toggleGiftTracking = useCallback(() => {
    setIsGiftTrackingExpanded((prev) => !prev);
  }, []);

  const giftTrackingProgress = GIFT_TRACKING_PROGRESS[trackingStatus];
  const giftTrackingStatusLabel = GIFT_TRACKING_STATUS_LABEL[trackingStatus];
  const giftTrackingTheme = GIFT_TRACKING_THEME[trackingStatus];

  const receiverName = useMemo(
    () => (receiver ? `${receiver.firstName} ${receiver.lastName}`.trim() : ''),
    [receiver]
  );

  const productsAmount = product?.amount ?? 0;
  const shippingFees = product?.shipping ?? 0;
  const externalFees = Number(order?.orderDetails?.externalFees) || 0;
  const totalAmount = useMemo(
    () => productsAmount + shippingFees + externalFees,
    [productsAmount, shippingFees, externalFees]
  );

  const onShare = useCallback(() => {
    // Share integration pending marketplace API/content definition.
  }, []);

  return {
    isLoading,
    isGiftTrackingExpanded,
    toggleGiftTracking,
    trackingUpdatedAt,
    giftTrackingProgress,
    giftTrackingStatusLabel,
    giftTrackingTheme,
    product,
    receiver,
    receiverName,
    orderId,
    orderDate,
    productsAmount,
    shippingFees,
    externalFees,
    totalAmount,
    currency: product?.currency ?? 'SAR',
    onShare,
  };
};

export default useController;
