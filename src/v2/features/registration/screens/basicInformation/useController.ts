import {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import {FIREBASE_REGISTRATION_FLOW} from 'src/firebase/constant';
import {
  SetToast,
  SetLoginProcessDataAction,
  setIsPrivacyConsent,
} from 'urpay/redux/redux.actions';
import API from 'urpay/api';
import {crashlyticsRecordError, Util} from 'urpay/utils';
import AppContext, {
  LOGIN_DATA,
  PROMOTIONAL_CONSENT_OPTED_IN,
  JUST_FINISHED_REGISTRATION,
  FIRST_LOGIN_AFTER_REGISTRATION_SKIP_CONSENT,
} from 'urpay/utils/AppContext';
import {setUserMobileInCrashlytics} from 'urpay/utils/FUNC/crashlyticsUtils';
import {PublicRoutes} from 'src/v2/routes/RoutesList';

export const useController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const [promotionalConsent, setPromotionalConsent] = useState(false);

  useEffect(() => {
    analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
      steps: FIREBASE_REGISTRATION_FLOW.STEPS.IDENTIFIERS_VIEW,
    });
  }, []);

  const onSubmit = async (values, _actions) => {
    // Save promotional consent opt-in state
    AppContext.put(
      PROMOTIONAL_CONSENT_OPTED_IN,
      promotionalConsent === true,
      true
    );

    // Handle referral code
    AppContext.put(
      Util.Constants.APP_CONTEXT.REFERRAL_CODE,
      values.hasReferral ? values.referralCode : null
    );

    const mobile = (
      Util.Constants.COUNTRY_CODE + values.mobile.substring(1)
    ).trim();
    AppContext.put(LOGIN_DATA, {mobile}, true);
    setUserMobileInCrashlytics(mobile);

    let registrationInfo;
    let preLoginResponse;

    try {
      preLoginResponse = await API.API_Calls.Authentication.preLogin({
        mobile,
        poiNum: values.id?.trim(),
      });

      if (preLoginResponse.withError) {
        dispatch(
          SetToast(API.getErrorMessage(preLoginResponse.errorCode), 'danger')
        );
        crashlyticsRecordError(
          preLoginResponse,
          FIREBASE_REGISTRATION_FLOW.STEPS.IDENTIFIERS_NEXT
        );
        return;
      }

      registrationInfo = {
        isRegistered: !!preLoginResponse.body.isRegistered,
        isMobileChanged: !!preLoginResponse.body.isMobileChanged,
      };

      if (!registrationInfo.isRegistered) {
        AppContext.put(JUST_FINISHED_REGISTRATION, true, true);
        AppContext.put(FIRST_LOGIN_AFTER_REGISTRATION_SKIP_CONSENT, true, true);
      }

      analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
        steps: FIREBASE_REGISTRATION_FLOW.STEPS.IDENTIFIERS_NEXT,
      });

      dispatch(setIsPrivacyConsent(true));
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
      crashlyticsRecordError(
        e,
        FIREBASE_REGISTRATION_FLOW.STEPS.IDENTIFIERS_NEXT
      );
      return;
    }

    if (registrationInfo.isRegistered && registrationInfo.isMobileChanged) {
      dispatch(SetToast(t('authentication.messages.30'), 'warning'));
      return;
    }

    await otpAndNavigate(mobile, values.id?.trim(), registrationInfo);
  };

  const otpAndNavigate = async (mobile, id, registrationInfo) => {
    try {
      const otpPurpose =
        Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_REGISTRATION;

      if (registrationInfo.isRegistered) {
        dispatch(SetToast(t('Login.ErrorMsg1'), 'danger'));
        return;
      }
      dispatch(
        SetLoginProcessDataAction({
          mobile,
          poiNumber: id,
          otpPurpose,
        })
      );

      // oncomplete otp
      const onCompleteOTP = (body: any) => {
        if (body) {
          navigation.navigate(
            PublicRoutes.AUTHENTICATION.REGISTRATION_DATE_OF_BIRTH as never
          );
          analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
            steps: FIREBASE_REGISTRATION_FLOW.STEPS.VERIFICATION_NEXT,
          });
        }
      };
      const onGenerateOTP = (body: any) => {
        dispatch(SetLoginProcessDataAction({otpRef: body.OTPReference}));
      };

      navigation.navigate(PublicRoutes.AUTHENTICATION.REGISTRATION_OTP, {
        data: {purpose: otpPurpose},
        onCompleteOTP,
        onGenerateOTP,
        headerProps: {
          stepsProps: {
            steps: 5,
            currentStep: 2,
          },
        },
      });
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
      crashlyticsRecordError(
        e,
        FIREBASE_REGISTRATION_FLOW.STEPS.IDENTIFIERS_NEXT
      );
    }
  };

  return {
    onSubmit,
    promotionalConsent,
    setPromotionalConsent,
  };
};
