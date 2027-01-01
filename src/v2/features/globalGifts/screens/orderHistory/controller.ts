import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {  useNavigation } from '@react-navigation/core';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import API from 'urpay/api';
import type {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';
import type {
  GiftsendaOrderResource,
  GiftsendaOrderStatus,
} from 'src/v2/features/globalGifts/api/types';
import { TRACKING_STATUS_BY_ORDER_STATUS } from 'src/v2/features/globalGifts/screens/orderDetails/controller';
import type { GiftTrackingStatus } from 'src/v2/features/globalGifts/screens/orderDetails/controller';
import type { TagType } from 'src/v2/components/atoms/tags';
import type { IFeaturedProduct } from 'src/v2/features/globalGifts/components/FeaturedProductCard';
import type { IReceiverDetailsValues } from 'src/v2/features/globalGifts/screens/receiverDetails/controller';
import { Util } from 'urpay/utils/index';

export type GiftOrder = {
  orderId: string;
  orderDate: string;
  trackingStatus: GiftTrackingStatus;
  product: IFeaturedProduct;
  receiver?: IReceiverDetailsValues;
  status?: GiftsendaOrderStatus;
};

const ORDER_STATUS_TAG: Record<
  GiftsendaOrderStatus,
  { type: TagType; label: { key: string }; icon?: string }
> = {
  INITIATED: {
    type: 'PENDING',
    label: { key: 'AwaitingAcceptance.GiftStatus' },
    icon: 'Clock',
  },
  PENDING: {
    type: 'DISABLED',
    label: { key: 'Disabled.Status' },
  },
  AWAITING_ACCEPTANCE: {
    type: 'PENDING',
    label: { key: 'AwaitingAcceptance.GiftStatus' },
    icon: 'Clock',
  },
  GIFT_ACCEPTED: {
    type: 'ACTIVE',
    label: { key: 'GiftAccepted.GiftStatus' },
    icon: 'mpBoxV2',
  },
  DELIVERED: {
    type: 'COMPLETED',
    label: { key: 'DelivDelivered.Status' },
    icon: 'mpBoxV2',
  },
  CANCELLED: {
    type: 'CANCELED',
    label: { key: 'Failed.Status' },
    icon: 'Clock',
  },
  FAILED: {
    type: 'CANCELED',
    label: { key: 'Failed.Status' },
  },
  REFUNDED: {
    type: 'DISABLED',
    label: { key: 'Failed.Status' },
  },
};

const PAGE_SIZE = 10;

const COMPLETED_STATUSES: GiftsendaOrderStatus[] = [
  'DELIVERED',
  "REFUNDED"
];
const ACTIVE_STATUSES: GiftsendaOrderStatus[] = [
  'AWAITING_ACCEPTANCE',
  'GIFT_ACCEPTED',
];

// The orders API doesn't return product name, image, amount or date yet,
// so only the fields it does return are mapped.
const mapOrder = (order: GiftsendaOrderResource): GiftOrder => ({
  orderId: order.orderId ?? '',
  orderDate: order.createAndUpdateDetails?.createDate
    ? Util.Functions.DateTimeFormat(order.createAndUpdateDetails.createDate)
    : '',
  status: order.status,
  trackingStatus:
    TRACKING_STATUS_BY_ORDER_STATUS[order.status!] ?? 'AWAITING_ACCEPTANCE',
  product: {
    id: order.orderDetails?.productId ?? '',
    imageUrl: 'defaultImgOption1',
    titleLabel: '',
    categoryLabel: '',
    priceLabel: '',
    amount: 0,
    currency: 'SAR',
  },
  receiver: {
    firstName: order.recipientDetails?.firstName ?? '',
    lastName: order.recipientDetails?.lastName ?? '',
    mobileNumber: order.recipientDetails?.phone ?? '',
    country: order.shippingAddress?.country ?? '',
    state: order.shippingAddress?.state ?? '',
    city: order.shippingAddress?.city ?? '',
    streetName: order.shippingAddress?.street ?? '',
    postalCode: order.shippingAddress?.zip ?? '',
  },
});

const TABS = [
  { label: { key: 'Active.Tab' }, payload: 'ACTIVE' },
  { label: { key: 'Completed.Tab' }, payload: 'COMPLETED' },
];

const useController = () => {
  const navigation = useNavigation<any>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const fetchData = useCallback(
    async (request: ListViewRequest): Promise<ListViewResponse<GiftOrder>> => {
      const offset: number = request?.pagination?.offset ?? 0;
      const allowed =
        selectedIndex === 1 ? COMPLETED_STATUSES : ACTIVE_STATUSES;
      try {
        const response = await API.API_Calls.GlobalGifts.getOrders({
          limit: PAGE_SIZE,
          offset,
          statuses: allowed.join(','),
        });
        if (response.withError || !response.body) {
          return { data: [], pagination: { total: 0 } };
        }
        const { count = 0, orders = [] } = response.body;
        const nextOffset = offset + PAGE_SIZE;
        return {
          data: orders
            .filter((order) => order.status && allowed.includes(order.status))
            .map(mapOrder),
          pagination: {
            total: count,
            offset: nextOffset,
            isCompleted: nextOffset >= count,
          },
        };
      } catch {
        return { data: [], pagination: { total: 0 } };
      }
    },
    [selectedIndex]
  );

  const onOrderPress = useCallback(
    (order: GiftOrder) => {
      navigation.navigate(PrivateRoutes.GLOBAL_GIFTS.ORDER_DETAILS, {
        product: order.product,
        receiver: order.receiver,
        orderId: `#${order.orderId}`,
        orderDate: order.orderDate,
        trackingStatus: order.trackingStatus,
      });
    },
    [navigation]
  );

  const onTabChange = useCallback((index: number) => {
    setSelectedIndex(index);
  }, []);

  const version = useMemo(
    () => `tab-${selectedIndex}`,
    [selectedIndex]
  );

  const getStatusTag = useCallback(
    (status?: GiftsendaOrderStatus) => ORDER_STATUS_TAG[status],
    []
  );

  const isOrderPressable = useCallback(
    (order: GiftOrder) =>
      order.status === 'DELIVERED' ||
      order.status === 'AWAITING_ACCEPTANCE' ||
      order.status === 'GIFT_ACCEPTED'
        ? () => onOrderPress(order)
        : undefined,
    [onOrderPress]
  );

  return {
    isOrderPressable,
    fetchData,
    onTabChange,
    selectedIndex,
    tabs: TABS,
    version,
    getStatusTag,
  };
};

export default useController;
