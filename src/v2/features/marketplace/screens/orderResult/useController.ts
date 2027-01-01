import {
  CommonActions,
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/core';
import moment from 'moment';
import React, {useCallback, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {BackHandler} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import {useDispatch} from 'react-redux';
import MarketPlaceRoutesList from 'src/v2/features/marketplace/routes/RoutesList';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {CART_ASYNC_STORAGE_KEY} from 'src/v2/features/marketplace/digital/util';
import i18n from 'src/i18next/i18n';
import API from 'urpay/api';
import {
  SetCartTotalItems,
  SetIsTabsShowing,
  SetIsTabsTransparent,
  SetToast,
} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils/index';
import AppContext from 'urpay/utils/AppContext';
import {navigateToDMPLanding} from 'src/v2/features/marketplace/digital/util';

const useController = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const routeParams = useRoute().params;
  const {t} = useTranslation();
  const [orderDetails, setOrderDetails] = React.useState(null);
  const [orderId] = React.useState(routeParams.orderId);
  const [loading, setLoading] = React.useState(true);
  const isGift = useMemo(() => routeParams?.isGift, [routeParams?.isGift]);
  const isKidAccount = Util.Functions.isKidAccount();

  React.useEffect(() => {
    const fetchAndClear = async () => {
      await getCurrentOrderDetails(orderId);
      try {
        AppContext.delete(
          CART_ASYNC_STORAGE_KEY.REORDER_UNAVAILABLE_ITEMS,
          true
        );
        AppContext.delete(CART_ASYNC_STORAGE_KEY.REORDER_INSUFFICIENT_ITEMS);
        if (!routeParams?.buyNow) {
          dispatch(SetCartTotalItems(0));
        }
      } catch (error) {
        console.error('Failed to remove reorder_unavailable_items:', error);
      }
    };

    fetchAndClear().then();
  }, [routeParams?.buyNow]);

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        navigateToDMPLanding();
        return true; // not to exit urpay
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress
      );

      return () => subscription.remove();
    }, [])
  );

  const getCurrentOrderDetails = useCallback(async (id) => {
    setLoading(true);
    const details = await API.API_Calls.Store.getDMPOrderHistoryDetail({
      incrementId: id,
    });

    if (details.body !== null) {
      setOrderDetails(details.body);
    }
    if (details.withError === true) {
      dispatch(SetToast(API.getErrorMessage(details.errorCode), 'danger'));
    }
    setLoading(false);
  }, []);

  const showTabs = useCallback(() => {
    dispatch(SetIsTabsShowing(true));
    dispatch(SetIsTabsTransparent(true));
  }, []);

  const goBackToHome = useCallback(() => {
    showTabs();
    if (isKidAccount) {
      navigation.dispatch(
        CommonActions.navigate({
          name: PrivateRoutes.SENDGIFT.GIFT_DASHBOARD,
        })
      );
    } else {
      navigateToDMPLanding(undefined, {
        orderId: orderDetails?.increment_id,
        isGift,
      });
    }
  }, [isGift, isKidAccount, navigation, orderDetails?.increment_id, showTabs]);

  const viewOrderDetails = useCallback(() => {
    navigation.navigate(MarketPlaceRoutesList.PAST_ORDER_DETAILS, {
      order: orderDetails,
    });
  }, [orderDetails]);

  const share = useCallback(() => {
    let orderData = orderDetails?.items?.map((order: any) => {
      return order?.vouchers_items?.map((voucher) => {
        return {
          title: order.name,
          orderId: orderDetails?.increment_id,
          code: voucher.voucher_code,
          expireDate:
            i18n.language === 'en'
              ? moment(voucher?.expiry).format('DD.MM.YYYY')
              : moment(voucher?.expiry).format('YYYY.MM.DD'),
        };
      });
    });

    let orderMessage = orderData?.map((order: any) => {
      return order?.map((voucher) => {
        return t('Digitals.ShareText.Message', {
          productname: voucher.title,
          OrderID: voucher.orderId,
          VoucherCode: voucher.code,
          date: voucher.expireDate,
        });
      });
    });

    Util.Functions.Share(orderMessage ? orderMessage?.join('\n\n') || '' : '');
  }, [orderDetails?.increment_id, orderDetails?.items]);

  const shareButton = useMemo(() => {
    return isGift ? null : {label: t('foodPickup.share'), action: share};
  }, [isGift, share, t]);

  const copyCode = useCallback((code: string) => {
    Clipboard.setString(code);
    dispatch(SetToast(t('Digitals.CodeCopied'), 'success'));
  }, []);

  return {
    t,
    goBackToHome,
    loading,
    orderDetails,
    viewOrderDetails,
    shareButton,
    copyCode,
    isGift,
    orderId,
  };
};
export default useController;
