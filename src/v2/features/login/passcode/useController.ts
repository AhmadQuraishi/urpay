import {useState, useCallback, useRef} from 'react';
import {StackActions, useNavigation, useRoute} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
// Utils and API
import {Util} from 'urpay/utils';
import API from 'urpay/api';
import {PublicRoutes} from 'src/v2/routes/RoutesList';
import {SetToast, SetLoginProcessDataAction} from 'src/redux/redux.actions';
import {
  getIsChangeMobile,
  getIsDefault,
  getLoginPendingTermsAndConditionVersion,
  getMobile,
  getPoiNumber,
} from 'src/redux/redux.selectors';
import {
  checkPasscodeFlow,
  removeDevice,
} from 'src/v2/features/login/utils/loginPreferences';
import {useAuthController} from 'src/v2/hooks/useAuthController';
import {ForgetPasswordScreens} from '../../forgetPassword';
import delay from 'lodash/delay';

// Types
interface ErrorType {
  errorCode?: string;
}

interface APIResponseType {
  errorCode?: string;
  body?: any;
}

export const useController = () => {
  // Hooks
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();
  const route = useRoute();
  // Route params
  const {acceptTerms} = (route.params as {acceptTerms?: boolean}) || {};
  // Selectors
  const loginMobile = useSelector(getMobile);
  const loginPoiNumber = useSelector(getPoiNumber);
  const pendingTermsAndConditionVersion = useSelector(
    getLoginPendingTermsAndConditionVersion
  );
  const isChangeMobile = useSelector(getIsChangeMobile);
  const isDefault = useSelector(getIsDefault);
  // State
  const [submitting, setSubmitting] = useState(false);
  const [resetFields, setResetFields] = useState(false);
  const [showDisclimar, setShowDisclimar] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [requiredFields, setRequiredFields] = useState(null);
  const [sliderInitialStep, setSliderInitialStep] = useState<number | null>(
    null
  );
  // Refs
  const incorrectPasscodeCounterRef = useRef(0);
  const forgetPasscodeRef = useRef<any>();
  // Navigation action from auth controller
  const {navigationAction, navigationProcess} = useAuthController();

  const resetPasscodeFields = useCallback(() => {
    setResetFields(true);
    delay(() => setResetFields(false), 250);
  }, []);

  // Main passcode submission handler
  const onSubmit = useCallback(
    async (passcode: string) => {
      try {
        setSubmitting(true);
        let registerDeviceResponse;

        try {
          registerDeviceResponse =
            await API.API_Calls.Authentication.consumerRegisterDevice({
              passcode: passcode,
              mobile: loginMobile,
              poiNum: loginPoiNumber,
            } as any);

          if (registerDeviceResponse.withError === true) {
            dispatch(
              SetToast(
                API.getErrorMessage(registerDeviceResponse.errorCode),
                'danger'
              )
            );
            resetPasscodeFields();
            setSubmitting(false);
            return;
          } else {
            //store device id and refresh device id in async storage
            await Util.SharedProcess.SaveLoggedInUserInLocalStorage({
              deviceToken: registerDeviceResponse.body.deviceToken,
              refreshDeviceToken:
                registerDeviceResponse.body.refreshDeviceToken,
            });
            //set device ID in the header
            API.setHeaderData({
              deviceToken: registerDeviceResponse.body.deviceToken,
            });
          }
        } catch (e: any) {
          checkPasscodeFlow({
            e,
            incorrectPasscodeCounterRef,
            setShowDisclimar,
            dispatch,
          });
          incorrectPasscodeCounterRef.current == 2
            ? setIsOpen(true)
            : setIsOpen(false);
          e.errorCode !== Util.Constants.NOTIFICATION_ERRORS.REMOVE_DEVICD &&
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
          setSubmitting(false);
          if (e.errorCode === API.CONSTANTS.ERRORS.CHECK_CODE_VIOLATION) {
            navigation.dispatch(StackActions.popToTop());
          }
          return;
        }

        try {
          if (acceptTerms) {
            if (!loginPoiNumber) {
              return;
            }
            const termsResponse =
              await API.API_Calls.Authentication.acceptNewTermsBeforeLogin({
                poi: {
                  poiNumber: loginPoiNumber,
                  poiType: Util.Functions.GetIDType(loginPoiNumber),
                },
                passCode: passcode,
                termsVersion: pendingTermsAndConditionVersion,
              } as any);

            if (termsResponse.withError === true) {
              dispatch(
                SetToast(API.getErrorMessage(termsResponse.errorCode), 'danger')
              );
              resetPasscodeFields();
              return;
            }
          }

          await Util.SharedProcess.softLogin({
            passcode: passcode,
            lang: i18n.language,
            mobile: loginMobile,
            poiNum: loginPoiNumber,
            isFirstTime: true,
          } as any);

          dispatch(
            SetLoginProcessDataAction({
              deviceId: registerDeviceResponse.body.deviceToken,
              passcode: passcode,
            })
          );

          setSubmitting(false);
          //navigate to
          await navigationAction();
        } catch (e: any) {
          resetPasscodeFields();
          setSubmitting(false);
          const error = e as APIResponseType;
          if (error?.errorCode === 'E430266') {
            dispatch(
              SetLoginProcessDataAction({
                pendingTermsAndConditionVersion:
                  error.body.pendingTermsAndConditionVersion || null,
              })
            );
            return;
          }
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
      } finally {
        setSubmitting(false);
      }
    },
    [
      pendingTermsAndConditionVersion,
      acceptTerms,
      loginPoiNumber,
      loginMobile,
      dispatch,
      i18n.language,
      navigationAction,
      checkPasscodeFlow,
      resetPasscodeFields,
    ]
  );

  // Untrusted mobile change submission handler
  const onSubmitUntrustedMobileChange = useCallback(
    async (passcode: string) => {
      try {
        setSubmitting(true);
        let untrustedRegisterDeviceResponse;

        try {
          untrustedRegisterDeviceResponse =
            await API.API_Calls.Authentication.consumerUntrustedDeviceMobileChange(
              {
                passcode: passcode,
                mobile: loginMobile,
                poiNum: loginPoiNumber,
                firstLoginFlg: true,
              } as any
            );

          if (untrustedRegisterDeviceResponse.withError === true) {
            dispatch(
              SetToast(
                API.getErrorMessage(untrustedRegisterDeviceResponse.errorCode),
                'danger'
              )
            );
            setSubmitting(false);
            return;
          } else {
            //store device id and refresh device id in async storage
            await Util.SharedProcess.SaveLoggedInUserInLocalStorage({
              deviceToken: untrustedRegisterDeviceResponse.body.deviceToken,
              refreshDeviceToken:
                untrustedRegisterDeviceResponse.body.refreshDeviceToken,
            });
            //set device ID in the header
            API.setHeaderData({
              deviceToken: untrustedRegisterDeviceResponse.body.deviceToken,
            });
          }
        } catch (e: any) {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
          checkPasscodeFlow({
            e,
            incorrectPasscodeCounterRef,
            setShowDisclimar,
            dispatch,
          });
          incorrectPasscodeCounterRef.current == 2
            ? setIsOpen(true)
            : setIsOpen(false);
          e.errorCode !== Util.Constants.NOTIFICATION_ERRORS.REMOVE_DEVICD &&
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
          setSubmitting(false);
          return;
        }

        try {
          const response = await Util.SharedProcess.softLogin({
            passcode: passcode,
            lang: i18n.language,
            mobile: loginMobile,
            poiNum: loginPoiNumber,
            isFirstTime: true,
          } as any);

          dispatch(
            SetLoginProcessDataAction({
              deviceId: untrustedRegisterDeviceResponse.body.deviceToken,
              passcode: passcode,
            })
          );

          setSubmitting(false);
          //navigate to
          navigation.push(
            PublicRoutes.AUTHENTICATION.ChangeMobileSuccess as never
          );
        } catch (e: any) {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
          setSubmitting(false);
        }
      } finally {
        setSubmitting(false);
      }
    },
    [
      loginMobile,
      loginPoiNumber,
      dispatch,
      i18n.language,
      navigation,
      checkPasscodeFlow,
    ]
  );

  // Forgot password handlers
  const onOTPForgetPassword = useCallback(async () => {
    try {
      dispatch(
        SetLoginProcessDataAction({
          otpPurpose: Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_LOGIN,
        })
      );
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: loginMobile,
        poiNumber: loginPoiNumber,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_RESET_PASSWORD,
      } as any);

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setSubmitting(false);
        return;
      } else {
        API.setHeaderData({otpToken: response.body.OTPToken});

        //set data in reducer
        dispatch(
          SetLoginProcessDataAction({
            mobile: loginMobile,
            poiNumber: loginPoiNumber,
            otpRef: response.body.OTPReference,
            otpToken: response.body.OTPToken,
            otpPurpose:
              Util.Constants.OTP_GENERATION_PURPOSE.CONSUMER_RESET_PASSWORD,
          })
        );
        setSubmitting(false);
        navigation.push(PublicRoutes.AUTHENTICATION.ForgotPasscode as never);
      }
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
      setSubmitting(false);
      return;
    }
  }, [dispatch, loginMobile, loginPoiNumber]);

  const onForgotPassword = useCallback(async () => {
    try {
      setSubmitting(true);
      const rulesInquiry =
        await API.API_Calls.Authentication.passwordResetRulesInquiry({
          mobileNumber: loginMobile,
          'poi.number': loginPoiNumber,
          isLogedIn: true,
        } as any);

      if (rulesInquiry.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(rulesInquiry.errorCode), 'danger')
        );
        setSubmitting(false);
        return;
      }

      if (!rulesInquiry.isAllowed) {
        dispatch(
          SetToast(API.getErrorMessage(rulesInquiry.errorCode), 'danger')
        );
        setSubmitting(false);
        return;
      }

      if (rulesInquiry?.validationFields?.length) {
        dispatch(
          SetLoginProcessDataAction({
            requiredFields: rulesInquiry.validationFields,
          })
        );
        if (rulesInquiry.isOTPRequired) {
          return onOTPForgetPassword();
        }
        setSubmitting(false);
        setRequiredFields(rulesInquiry.validationFields);
        navigation.navigate(
          PublicRoutes.AUTHENTICATION.ForgotPasscode as never,
          {
            screen: ForgetPasswordScreens.QUESTION,
          }
        );
      } else {
        if (rulesInquiry.isOTPRequired) {
          return onOTPForgetPassword();
        }

        const authorizedState =
          await API.API_Calls.Authentication.passwordResetAuthorization({
            mobileNumber: loginMobile,
            action: 'reset',
          } as any);

        if (authorizedState.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(authorizedState.errorCode), 'danger')
          );
          setSubmitting(false);
          return;
        }
        setSubmitting(false);
        API.setHeaderData({otpToken: authorizedState.body.OTPToken});
        setSliderInitialStep(2);
        forgetPasscodeRef.current?.open('top');
      }
    } catch (e: any) {
      console.error('passwordResetRulesInquiry', e);
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return;
    }
  }, [dispatch, loginMobile, loginPoiNumber, onOTPForgetPassword]);

  // Remove login handler
  const removeLogin = useCallback(() => {
    removeDevice({
      dispatch,
      navigation,
      incorrectPasscodeCounterRef,
      loginPoiNumber,
      tooltip: null,
    });
  }, [dispatch, navigation, loginPoiNumber, removeDevice]);

  return {
    submitting,
    onSubmit,
    onForgotPassword,
    removeLogin,
    resetFields,
  };
};
