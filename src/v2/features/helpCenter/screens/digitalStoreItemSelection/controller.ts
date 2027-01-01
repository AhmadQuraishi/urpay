import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'urpay/api';
import { Util } from 'urpay/utils/index';
import {
  formateDate,
  initialPlaceHolders,
} from 'src/v2/features/marketplace/digital/util';
import { MarketplaceProductType } from 'src/v2/features/marketplace/api/marketplace.types';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { useTheme } from 'src/Theme/useTheme';
import { InfoModelRef } from 'src/v2/components/templates/sheets/infoModal';
import { HELP_CENTER_ROUTES } from '../../routes/constants';

type ItemSelectionRouteParams = {
  digitalStoreItemSelection: {
    selectedOrder?: any;
    classificationCode?: string;
  };
};

export const useDigitalStoreOrderDetails = ({
  order,
  selectedItems,
  onItemsSelected,
}: {
  order?: any;
  selectedItems?: any[];
  onItemsSelected?: (item: any) => void;
}) => {
  const { t } = useTranslation();
  const { AppStylesV2 } = useTheme();
  const dispatch = useDispatch();
  const [orderDetails, setOrderDetails] = useState<any>({
    items: initialPlaceHolders,
    physicalItems: initialPlaceHolders,
    digitalItems: initialPlaceHolders,
  });
  const [selectedVoucher, setSelectedVoucher] = useState(null);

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

    const physicalItems: any[] = [];
    const digitalItems: any[] = [];
    const physicalItemsByShipment: Record<string, any> = {};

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
          item_id: String(item.item_id),
        };

        physicalItemsByShipment[shipmentKey].groupedItems.push(singleItem);
        physicalItemsByShipment[shipmentKey].quantity += 1;
        physicalItemsByShipment[shipmentKey].row_total += singleItem.row_total;
        physicalItemsByShipment[shipmentKey].sub_total += singleItem.sub_total;
      }
    });

    return {
      physicalItems: Object.values(physicalItemsByShipment),
      digitalItems,
    };
  };

  const getOrderDetails = useCallback(
    async (orderIncrementId: string) => {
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
          const { physicalItems, digitalItems } = flattenOrderItems({
            ...response.body,
          });
          setOrderDetails({
            ...response.body,
            physicalItems,
            digitalItems,
          });
        }

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        }
      } catch (error) {
        dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
      }
    },
    [dispatch]
  );

  useEffect(() => {
    if (!order?.increment_id) {
      return;
    }
    getOrderDetails(order?.increment_id);
  }, [getOrderDetails, order?.increment_id]);

  const handleItemSelection = useCallback(
    (item: any) => {
      if (onItemsSelected) {
        onItemsSelected(item);
      } else {
        setSelectedVoucher(item);
      }
    },
    [onItemsSelected]
  );

  const isItemSelected = useCallback(
    (id: string | number | undefined) => {
      if (selectedItems && Array.isArray(selectedItems)) {
        return selectedItems.some((item) => item.item_id === id);
      }
      return selectedVoucher?.item_id === id;
    },
    [selectedItems, selectedVoucher]
  );

  const orderDetailsData: ICellViewProps[] = useMemo(() => {
    const data: ICellViewProps[] = [];
    data.push({
      id: 'PastOrders.OrderId',
      title: t('PastOrders.OrderId', 'Order ID'),
      subtitle: `#${order?.increment_id}`,
    });
    data.push({
      id: 'PastOrders.OrderDate',
      title: t('PastOrders.OrderDate', 'Order Date'),
      subtitle: order?.created_at ? formateDate(order.created_at, 'order') : '',
    });
    return data;
  }, [order?.increment_id, order?.created_at, t]);

  const paymentDetailsData: ICellViewProps[] = useMemo(() => {
    const data: ICellViewProps[] = [];
    data.push({
      id: 'Digitals.Payment.Label4',
      title: { key: 'Digitals.Payment.Label4' },
      amount: `${Util.Functions.MoneyFormat(orderDetails?.grand_total)}`,
      amountColor: AppStylesV2.content_body,
    });
    return data;
  }, [orderDetails?.grand_total, AppStylesV2, t]);

  return {
    t,
    orderDetails,
    orderDetailsData,
    paymentDetailsData,
    handleItemSelection,
    isItemSelected,
  };
};

const useController = () => {
  const navigation = useNavigation<any>();
  const route =
    useRoute<
      RouteProp<ItemSelectionRouteParams, 'digitalStoreItemSelection'>
    >();
  const modalRef = useRef<InfoModelRef>(null);

  const { selectedOrder, classificationCode = '' } = route.params ?? {};
  const [selectedItems, setSelectedItems] = useState<any[]>([]);

  const handleCancel = useCallback(() => {
    modalRef.current?.open();
  }, []);

  const backAfterCheck = useCallback(() => {
    navigation.popToTop();
    modalRef.current?.close();
  }, [navigation]);

  const handleItemSelection = useCallback((item: any) => {
    const itemId = item.item_id;
    setSelectedItems((prev) => {
      const exists = prev.find((i) => i.item_id === itemId);
      if (exists) {
        return [];
      } else {
        return [item];
      }
    });
  }, []);

  const handleProceedToSuccess = useCallback(() => {
    const selectedItem = selectedItems[0];
    const rawItemId = String(selectedItem?.item_id ?? '').split('_')[0];
    const transformedItem = {
      created_at: selectedOrder?.created_at,
      order_id: selectedOrder?.increment_id || selectedOrder?.entity_id,
      name: selectedItem?.name,
      // TODO: must be checking with team Add any additional transformations if needed
      product_id:
        (selectedItem?.product_id ?? selectedItem?.entity_id ?? rawItemId) ||
        undefined,
      price: selectedItem?.original_price || selectedItem?.price,
    };

    navigation.navigate(HELP_CENTER_ROUTES.createTicket, {
      digitalStoreOrderAttributes: transformedItem,
      classificationCode,
    });
  }, [selectedItems, navigation, selectedOrder, classificationCode]);

  return {
    selectedOrder,
    selectedItems,
    modalRef,
    handleCancel,
    backAfterCheck,
    handleItemSelection,
    handleProceedToSuccess,
  };
};

export default useController;
