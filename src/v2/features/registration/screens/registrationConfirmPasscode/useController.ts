import {useCallback, useEffect, useMemo, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {StackActions} from '@react-navigation/native';

import {SetToast, setUserWallet} from 'urpay/redux/redux.actions';
import {crashlyticsRecordError, Util} from 'urpay/utils';
import API from 'src/api';
import {PublicRoutes} from 'src/v2/routes/RoutesList';
import {
  SetLoginProcessDataAction,
  SetUserDetails,
} from 'src/redux/redux.actions';
import {
  getIsHijri,
  getLoginDateOfBirth,
  getLoginPasscode,
  getMobile,
  getOtpRef,
  getPoiNumber,
} from 'src/redux/redux.selectors';
import {useAuthController} from 'src/v2/hooks/useAuthController';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import {FIREBASE_REGISTRATION_FLOW} from 'src/firebase/constant';
import {handleError} from 'urpay/utils/errorHandler';
import AppContext from 'urpay/utils/AppContext';

interface APIResponseType {
  errorCode?: string;
  body?: any;
  withError?: boolean;
}

export const useController = () => {
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const loginPasscode = useSelector(getLoginPasscode);
  const otpRef = useSelector(getOtpRef);
  const loginMobile = useSelector(getMobile);
  const loginPoiNumber = useSelector(getPoiNumber);
  const isHijri = useSelector(getIsHijri);
  const dateOfBirth = useSelector(getLoginDateOfBirth);
  const [submitting, setSubmitting] = useState(false);
  const {navigationAction} = useAuthController();

  // Bulk user logic ported from v1: src/features/authentication/registration/registrationConfirmPasscode.js
  const isBulkUser = useMemo(() => Util.Functions.isBulkUser(), []);

  useEffect(() => {
    analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
      steps: FIREBASE_REGISTRATION_FLOW.STEPS.CONFIRM_PASSCODE_VIEW,
    });
  }, []);

  const onSubmit = useCallback(
    async (passcode: string): Promise<void> => {
      return new Promise(async (resolve, reject) => {
        setSubmitting(true);
        let loginResult: any;
        let ARBverify: any;
        try {
          // validate passcode if match the original passcode
          if (passcode !== loginPasscode) {
            reject();
            dispatch(SetToast(t('authentication.messages.22'), 'warning'));
            setSubmitting(false);
            crashlyticsRecordError(
              new Error('authentication.messages.22'),
              FIREBASE_REGISTRATION_FLOW.STEPS.CONFIRM_PASSCODE_NEXT
            );
            return;
          }
          // from v1: src/features/authentication/registration/registrationConfirmPasscode.js
          if (isBulkUser) {
            const rulesInquiry =
              await API.API_Calls.Authentication.passwordResetRulesInquiry({
                mobileNumber: loginMobile,
                'poi.number': loginPoiNumber,
                isLogedIn: true,
              });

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

            const validationFields: Record<string, string> = {};
            if (isHijri) {
              validationFields['DATE_OF_BIRTH_HIJRI'] = dateOfBirth;
            } else {
              validationFields['DATE_OF_BIRTH'] = dateOfBirth;
            }

            const authorizedState =
              await API.API_Calls.Authentication.passwordResetAuthorization({
                mobileNumber: loginMobile,
                poiNumber: loginPoiNumber,
                action: 'reset',
                validationFields,
              });

            if (authorizedState.withError === true) {
              dispatch(
                SetToast(
                  API.getErrorMessage(authorizedState.errorCode),
                  'danger'
                )
              );
              setSubmitting(false);
              return;
            }

            API.setHeaderData({otpToken: authorizedState.body.OTPToken});

            const response =
              await API.API_Calls.Authentication.changeConsumerPasscode({
                action: 'reset',
                newPasscode: passcode,
              });

            if (response.withError === true) {
              dispatch(
                SetToast(API.getErrorMessage(response.errorCode), 'danger')
              );
              setSubmitting(false);
              return;
            }
          } else {
          const referID = AppContext.get(
            Util.Constants.ASYNC_STORAGE_KEYS.REFER_ID,
            true
          );

          const referralCode = AppContext.get(
            Util.Constants.APP_CONTEXT.REFERRAL_CODE
          );

          const data: any = {
            OTPRefrence: otpRef,
            passCode: loginPasscode,
            mobileNumber: loginMobile,
            poiNum: loginPoiNumber,
            referrerCustomerId: referID ?? undefined,
            refererCode: referralCode ?? undefined,
          };
          isHijri
            ? (data.unverifiedDateOfBirthHijri = dateOfBirth)
            : (data.unverifiedDateOfBirth = dateOfBirth);
          ARBverify = await API.API_Calls.Authentication.consumerOnBoarding({
            ...data,
          });

          if (ARBverify.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(ARBverify.errorCode), 'danger')
            );
            setSubmitting(false);
            navigation.dispatch(StackActions?.popToTop());
            crashlyticsRecordError(
              ARBverify,
              FIREBASE_REGISTRATION_FLOW.STEPS.CONFIRM_PASSCODE_NEXT
            );
            return;
          } else {
            dispatch(
              setUserWallet([
                {
                  id: ARBverify.body.walletNum,
                  tier: ARBverify.body.walletTier,
                  type: Util.Constants.WALLET_TYPES.CONSUMER as any,
                },
              ])
            );
            dispatch(
              SetUserDetails({
                consumerId: ARBverify.body.consumerId,
                userId: loginPoiNumber,
                mobile: loginMobile,
                bypassIdValidation: ARBverify.body.bypassIdValidation as any,
                bypassKYC: ARBverify.body.bypassKYC as any,
              } as any)
            );

            await Util.SharedProcess.SaveLoggedInUserInLocalStorage({
              isLoggedIn: true,
              consumerId: ARBverify.body.consumerId,
              poiNumber: loginPoiNumber,
            } as any);
          }
          resolve();
          }
        } catch (e: any) {
          setSubmitting(false);
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
          navigation.dispatch(StackActions?.popToTop());
          crashlyticsRecordError(
            e,
            FIREBASE_REGISTRATION_FLOW.STEPS.CONFIRM_PASSCODE_NEXT
          );
          reject();
          return;
        }

        try {
          const registerDeviceResponse =
            await API.API_Calls.Authentication.consumerRegisterDevice({
              passcode: passcode,
              mobile: loginMobile,
              poiNum: loginPoiNumber,
              otpToken: otpRef,
            } as any);
          if (registerDeviceResponse.withError === true) {
            dispatch(
              SetToast(
                API.getErrorMessage(registerDeviceResponse.errorCode),
                'danger'
              )
            );
            setSubmitting(false);
            crashlyticsRecordError(
              registerDeviceResponse,
              FIREBASE_REGISTRATION_FLOW.STEPS.CONFIRM_PASSCODE_NEXT
            );
            return;
          } else {
            // store device id and refresh device id in async storage
            // store security key , device token & set IsDeviceLoggedIn as true in async storage
            const localStorageData: any = {
              deviceToken: registerDeviceResponse.body.deviceToken,
              refreshDeviceToken:
                registerDeviceResponse.body.refreshDeviceToken,
              isLoggedIn: true,
            };

            if (ARBverify?.body?.consumerId) {
              localStorageData.consumerId = ARBverify.body.consumerId;
            }

            await Util.SharedProcess.SaveLoggedInUserInLocalStorage(
              localStorageData
            );
            // set device ID in the header
            API.setHeaderData({
              deviceToken: registerDeviceResponse.body.deviceToken,
            });

            // set device id in login process state to be used in biometric linking
            dispatch(
              SetLoginProcessDataAction({
                deviceId: registerDeviceResponse.body.deviceToken,
              })
            );
          }
        } catch (e: any) {
          handleError(e, dispatch, navigation);
          setSubmitting(false);
          crashlyticsRecordError(
            e,
            FIREBASE_REGISTRATION_FLOW.STEPS.CONFIRM_PASSCODE_NEXT
          );
          reject();
          return;
        }

        try {
          loginResult = await Util.SharedProcess.softLogin({
            passcode: passcode,
            lang: i18n.language,
            isFirstTime: true,
            poiNum: loginPoiNumber,
          });
          dispatch(
            SetLoginProcessDataAction({
              passcode: passcode,
            })
          );
          // Bulk user logic ported from v1: src/features/authentication/registration/registrationConfirmPasscode.js
          // Only resolve for non-bulk users after soft login
          if (!isBulkUser) {
            resolve();
          }
        } catch (e: any) {
          const error = e as APIResponseType;
          crashlyticsRecordError(
            error as any,
            FIREBASE_REGISTRATION_FLOW.STEPS.CONFIRM_PASSCODE_NEXT
          );
          if (error?.errorCode === 'E430266') {
            dispatch(
              SetLoginProcessDataAction({
                pendingTermsAndConditionVersion:
                  error.body?.pendingTermsAndConditionVersion || null,
              })
            );
            (navigation as any)?.navigate(
              PublicRoutes.AUTHENTICATION.TERMS_AND_CONDITIONS
            );
            return;
          }
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
          setSubmitting(false);
          return;
        }

        /*call ARB verification and check the response if the response is true that mean the user is verified
         * and we have to redirect to Notification & biometric page directly without asking for
         *  other type of verification*/
        setSubmitting(false);
        await navigationAction(true);
        analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
          steps: FIREBASE_REGISTRATION_FLOW.STEPS.CONFIRM_PASSCODE_NEXT,
        });
      });
    },
    [
      isBulkUser,
      dispatch,
      t,
      loginPasscode,
      otpRef,
      loginMobile,
      loginPoiNumber,
      isHijri,
      dateOfBirth,
      navigation,
      i18n.language,
      navigationAction,
    ]
  );

  const handleCancel = useCallback((): void => {
    navigation.dispatch(StackActions?.popToTop());
  }, [navigation]);

  return {
    onSubmit,
    handleCancel,
    submitting,
    isBulkUser,
  };
};
