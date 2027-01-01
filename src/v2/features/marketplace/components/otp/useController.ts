import {useNavigation, useRoute, RouteProp} from '@react-navigation/native';
import {useCallback, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {SetToast, SetLoginProcessDataAction} from 'urpay/redux/redux.actions';
import {getMobile, getOtpRef, getOtpToken, getUserWallets} from 'urpay/redux/redux.selectors';
import {useGiftContext} from 'src/v2/features/marketplace/context';
import API from 'src/api';
import {Util} from 'urpay/utils';

type RouteParams = {
  amount: string;
};

const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const route = useRoute<RouteProp<{params: RouteParams}, 'params'>>();
  const {selectedContact, selectedGift, giftMessage} = useGiftContext();
  const loginMobile = useSelector(getMobile);
  const otpRef = useSelector(getOtpRef);
  const otpToken = useSelector(getOtpToken);
  const userWallets = useSelector(getUserWallets);
  const amount = route.params?.amount || '0';

  const lastFourDigits = useMemo(() => {
    return loginMobile.substr(loginMobile.length - 4);
  }, [loginMobile]);

  // Header props for the OTP screen
  // Note: ScreenWithOTP already handles the subtitle with translation,
  // so we can pass empty headerProps or customize if needed
  const headerProps = useMemo(() => ({
    subTitleLabel: t('VerificationCode.Description1') + ' 05XXXX' + lastFourDigits,
  }), [lastFourDigits, t]);

  // Create gift request after OTP validation
  const createGiftRequest = useCallback(async () => {
    try {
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
        if (response.errorCode === 'E430191') {
          // Navigate to IVR call screen - if route exists
          // Note: IVR route may need to be added to v2 routes
          // navigation.navigate(PRV_Routes.GIFT.IVR_CALL);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        }
      } else {
        navigation.navigate(PRV_Routes.GIFT.SUCCESS, {amount});
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
    }
  }, [amount, giftMessage, selectedGift, selectedContact, userWallets, dispatch, navigation]);

  // Handle OTP submission
  const handleOTPSubmit = useCallback(
    async (otp: string) => {
      return new Promise(async (resolve, reject) => {
        try {
          const otpPurpose = Util.Constants.OTP_GENERATION_PURPOSE.SEND_GIFT;
          const response = await API.API_Calls.Authentication.validateOTP({
            purpose: otpPurpose,
            mobileNumber: loginMobile,
            otp: otp,
            otpRef: otpRef,
            otpToken: otpToken,
            params: {
              currency: 'SAR',
              AMOUNT: Util.Functions.MoneyFormat(parseFloat(amount)),
            },
          });

          if (response.withError === true) {
            if (response.errorCode === 'E430057') {
              // Force resend OTP - this is handled by the OTP component
              dispatch(SetToast(t('authentication.messages.16'), 'success'));
              reject(new Error('E430057'));
            } else {
              dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
              reject(new Error(response.errorCode));
            }
          } else {
            // Set OTP in reducer
            API.setHeaderData({otpToken: response.body.otpToken});
            dispatch(SetLoginProcessDataAction({otp: otp}));
            await createGiftRequest();
            resolve(undefined);
          }
        } catch (e: any) {
          if (e.errorCode === 'E430057') {
            // Force resend OTP - this is handled by the OTP component
            dispatch(SetToast(t('authentication.messages.16'), 'success'));
          } else {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
          }
          reject(e);
        }
      });
    },
    [loginMobile, otpRef, otpToken, amount, dispatch, t, createGiftRequest]
  );

  // Handle OTP resend
  const handleResendOTP = useCallback(async () => {
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        otpRef: otpRef,
        mobileNumber: loginMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.SEND_GIFT,
        params: {
          currency: 'SAR',
          AMOUNT: Util.Functions.MoneyFormat(parseFloat(amount)),
        },
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        API.setHeaderData({otpToken: response.body.OTPToken});
        dispatch(
          SetLoginProcessDataAction({
            otpRef: response.body.reference,
          })
        );
        dispatch(SetToast(t('authentication.messages.16'), 'success'));
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  }, [otpRef, loginMobile, amount, dispatch, t]);

  return {
    handleOTPSubmit,
    handleResendOTP,
    headerProps,
    lastFourDigits,
  };
};

export default useController;
