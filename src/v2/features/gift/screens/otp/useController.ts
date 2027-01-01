import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {useCallback, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {
  SetToast,
  SetDMPSplitCartId,
} from 'urpay/redux/redux.actions';
import {
  getCorrelationId,
  getUserWallets,
  getUserMobile,
} from 'urpay/redux/redux.selectors';
import {useGiftContext} from '../../context';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {clearCorrelationId} from 'urpay/redux/redux.actions/MarketplaceCorrelationId';
import {resetWishlistItems} from 'src/v2/features/marketplace/digital/util/wishlistUtil';
import {DeviceEventEmitter} from 'react-native';

type RouteParams = {
  amount: string;
  OTPData: any;
};

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const {selectedContact, selectedGift, giftMessage, giftFlowType} =
    useGiftContext();
  const userWallets = useSelector(getUserWallets);
  const correlationId = useSelector(getCorrelationId);
  const amount = route.params?.amount || '0';
  const OTPData = route.params?.OTPData;

  const isCashGift = giftFlowType === 'Cash';

  const purpose = isCashGift 
    ? Util.Constants.OTP_GENERATION_PURPOSE.SEND_GIFT 
    : Util.Constants.OTP_GENERATION_PURPOSE.DMP_ORDER;

  const formattedAmount = Util.Functions.MoneyFormat(parseFloat(amount));

  const params = isCashGift ? {
    currency: 'SAR',
    AMOUNT: formattedAmount,
  } : {
    otpRef: OTPData?.otpReference,
  };

  const userMobile = useSelector(getUserMobile);

  const resetCurrentCartId = useCallback(() => {
    dispatch(SetDMPSplitCartId(null as any) as any);
  }, [dispatch]);

  const onOtpSuccess = useCallback(async () => {
    resetCurrentCartId();
    resetWishlistItems();
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.CART_UPDATED);
    dispatch(clearCorrelationId() as any);
    navigation.navigate(PRV_Routes.GIFT.SUCCESS);
  }, [dispatch, navigation, resetCurrentCartId]);

  const onCompleteOTP = useCallback(
    async (otpData: any, additionalData: any) => {
      try {
        if (isCashGift) {
          const response = await API.API_Calls.SendGift.CreateGiftRequest({
            currency: 'SAR',
            value: Number(amount),
            giftMessage: giftMessage.trim(),
            giftTheme: selectedGift?.themeData?.themeId || '',
            giftType: selectedGift?.giftTypeKey || '',
            sourceWalletNumber: userWallets[0]?.id || '',
            targetMobileNumber: selectedContact?.mobile || '',
            transactionRequestType: 'COUT_GIFT_REQUEST',
          });

          if (response.withError === true) {
            // E430191: manual IVR verification required
            if (response.errorCode === 'E430191') {
              navigation.navigate(PRV_Routes.GIFT.IVR, {
                requestId: response.requestId,
                amount,
              });
            } else {
              dispatch(
                SetToast(API.getErrorMessage(response.errorCode), 'danger')
              );
            }
          } else {
            navigation.navigate(PRV_Routes.GIFT.SUCCESS, {amount});
          }
        } else {

          const response = await API.API_Calls.Store.executePayment(
            {
              externalTransactionId: OTPData.externalTransactionId,
              sourceConusmerWalletNumber: userWallets[0].id,
              mobileNumber: userMobile,
              otp: additionalData?.otp,
              otpReference: OTPData.otpReference,
            },
            correlationId
          );

          if (response.withError === true) {
            throw response;
          }
          onOtpSuccess();
        }
      } catch (e: any) {
        if (!isCashGift) {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
          return;
        }
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
      }
    },
    [
      isCashGift,
      amount,
      giftMessage,
      selectedGift,
      selectedContact,
      userWallets,
      dispatch,
      navigation,
      OTPData,
      correlationId,
      onOtpSuccess,
      userMobile
    ]
  );

  return {
    onCompleteOTP,
    purpose,
    params,
    formattedAmount,
    autoGenerate: isCashGift,
    otpRef: isCashGift ? undefined : OTPData?.otpReference,
  };
};

export default useController;
