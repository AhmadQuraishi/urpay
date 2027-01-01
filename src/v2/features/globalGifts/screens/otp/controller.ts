import {useCallback, useMemo} from 'react';
import {useNavigation, useRoute} from '@react-navigation/core';
import {useDispatch} from 'react-redux';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import type {CountryItem} from 'src/util/types.remote-config';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import type {IFeaturedProduct} from 'src/v2/features/globalGifts/components/FeaturedProductCard';
import type {IReceiverDetailsValues} from 'src/v2/features/globalGifts/screens/receiverDetails/controller';

// OTP purpose the order payment endpoint requires.
const ORDER_PAYMENT_OTP_PURPOSE = '071';

const useController = () => {
  const {params} = useRoute<any>();
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();

  const product: IFeaturedProduct | undefined = params?.product;
  const country: CountryItem | undefined = params?.country;
  const receiver: IReceiverDetailsValues | undefined = params?.receiver;
  const orderId: string | undefined = params?.orderId;

  const data = useMemo(
    () => ({
      purpose: ORDER_PAYMENT_OTP_PURPOSE,
      params: {orderId},
      currency: product?.currency,
    }),
    [orderId, product?.currency]
  );

  const onCompleteOTP = useCallback(async () => {
    if (!orderId) {
      return;
    }
    const backToSelectCountry = () =>
      navigation.navigate(PrivateRoutes.GLOBAL_GIFTS.SELECT_COUNTRY);
    try {
      const response = await API.API_Calls.GlobalGifts.payOrder({orderId});
      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        backToSelectCountry();
        return;
      }
      navigation.navigate(PrivateRoutes.GLOBAL_GIFTS.ORDER_SUCCESS, {
        product,
        country,
        receiver,
        orderId,
      });
    } catch (error: any) {
      dispatch(
        SetToast(API.getErrorMessage(error?.errorCode, error), 'danger')
      );
      backToSelectCountry();
    }
  }, [navigation, dispatch, product, country, receiver, orderId]);

  return {data, onCompleteOTP, autoGenerate: true};
};

export default useController;
