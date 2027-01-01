import {useState, useCallback} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';

// Utils and API
import {Util} from 'urpay/utils';
import API from 'urpay/api';
import {PublicRoutes} from 'src/v2/routes/RoutesList';
import {ClearLoginProcessDataAction, SetToast} from 'src/redux/redux.actions';
import {
  getIsChangeMobile,
  getIsChangeMobileRequireVerification,
  getIsKid,
  getMobile,
  getOtpPurpose,
  getPoiNumber,
} from 'urpay/redux/redux.selectors';
import {nafathPurpose, nafathSource} from '../../verification';

// Types
interface ErrorType {
  errorCode?: string;
}

export const useController = () => {
  // Hooks
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  // Selectors
  const loginMobile = useSelector(getMobile);
  const otpPurpose = useSelector(getOtpPurpose);
  const isChangeMobile = useSelector(getIsChangeMobile);
  const isChangeMobileRequireVerification = useSelector(
    getIsChangeMobileRequireVerification
  );
  const isKid = useSelector(getIsKid);
  const poiNumber = useSelector(getPoiNumber);
  // State
  const [submitting, setSubmitting] = useState(false);
  // Computed values
  const customerMobile = loginMobile;
  const lastFourDigit = customerMobile?.substr(customerMobile?.length - 4);
  const LoginStatusIsKid = isKid;
  const poiType = Util.Functions.getPoiType(poiNumber);
  const data = useRoute().params ?? ({} as any);
  data.purpose = LoginStatusIsKid
    ? Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_KIDS_CHANGE_MOBILE
    : otpPurpose;
  data.mobile = data.mobileNumber || customerMobile;

  // Navigation handlers
  const fallBackToLogin = useCallback(() => {
    dispatch(ClearLoginProcessDataAction());
    navigation.navigate(PublicRoutes.AUTHENTICATION.LOGIN as never);
  }, [dispatch, navigation]);

  // Change mobile number logic
  const changeMobile = useCallback(async () => {
    setSubmitting(true);
    if (isChangeMobileRequireVerification === true) {
      try {
        if (isKid) {
          navigation.navigate(
            PublicRoutes.AUTHENTICATION.CHANGE_MOBILE_PASSCODE as never
          );
          return;
        } else {
          // Update mobile number flow here
          const response =
            await API.API_Calls.UpdateMobileNumber.initiateMobileChange({
              newMobileNumber: loginMobile,
              poiNumber,
              poiType,
            } as any);

          if (response.withError === true) {
            setSubmitting(false);
            fallBackToLogin();
            dispatch(
              SetToast(t('LogIn&Register.urpayLogN.ErrorMsg1'), 'danger')
            );
          } else {
            console.log('Initiate API response: ------> ------>', response);
            if (response.body.isTahakookVerified) {
              console.log('Tahaqooq verified');
              if (response.body.verificationMethod === 'NAFATH') {
                console.log('NAFATH verificationMethod');
                const {nafath = {}} = response.body ?? {};
                const {random} = nafath;

                navigation.navigate(
                  PublicRoutes.AUTHENTICATION.CHANGE_MOBILE_NAFATH_GUIDE,
                  {
                    transId: response.header.requestId,
                    random,
                  } as never
                );
              } else if (response.body.verificationMethod === 'ABSHER') {
                console.log('ABSHER verificationMethod');
                navigation.navigate(
                  PublicRoutes.AUTHENTICATION
                    .LOGIN_CHANGE_MOBILE_VERIFICATION as never
                );
              }
            } else {
              console.log('Tahqooq not verified');
              // tahaqooq not verified
              // show error and navigate to login screen
              fallBackToLogin();
              dispatch(
                SetToast(t('LogIn&Register.urpayLogN.ErrorMsg1'), 'danger')
              );
            }
          }
        }
      } catch (e) {
        setSubmitting(false);
        fallBackToLogin();
        dispatch(SetToast(t('LogIn&Register.urpayLogN.ErrorMsg1'), 'danger'));
      } finally {
        setSubmitting(false);
      }
    } else {
      setSubmitting(false);
      navigation.navigate(PublicRoutes.AUTHENTICATION.LOGIN_PASSCODE as never);
    }
  }, [
    isChangeMobileRequireVerification,
    isKid,
    loginMobile,
    poiNumber,
    poiType,
    fallBackToLogin,
    dispatch,
    t,
    navigation,
  ]);

  const handleOnCompleteOtp = useCallback(
    async (body: any) => {
      if (body) {
        if (isChangeMobile === true) {
          await changeMobile();
        } else {
          const isBulkUser = Util.Functions.isBulkUser();
          if (isBulkUser)
            navigation.navigate(
              PublicRoutes.AUTHENTICATION.REGISTRATION_DATE_OF_BIRTH as never
            );
          else
            navigation.navigate(
              PublicRoutes.AUTHENTICATION.LOGIN_PASSCODE as never
            );
        }
      }
    },
    [isChangeMobile, changeMobile, navigation]
  );

  return {
    submitting,
    lastFourDigit,
    // Handlers
    handleOnCompleteOtp,
    data,
  };
};
