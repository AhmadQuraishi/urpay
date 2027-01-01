import {useCallback, useMemo, useState} from 'react';
import {useNavigation, useRoute, StackActions} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {
  getMobile,
  getPoiNumber,
  getUserUpgradeConsumerRules,
} from 'src/redux/redux.selectors';
import {ClearLoginProcessDataAction} from 'src/redux/redux.actions/LoginProcess/loginProcess.actions';
import {SetToast} from 'src/redux/redux.actions/setToast';
import {PublicRoutes} from 'src/v2/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
import type {INafathChangeMobileGuideParams} from './types';
import type {IVerificationProps} from 'src/v2/features/verification/types';
import {VerificationScreenNames} from 'src/v2/features/verification/types';
import {Linking} from 'react-native';
import {
  isNafathAppInstalled,
  nafathAppUri,
  nafathStoreUrl,
  nafathPurpose,
  nafathSource,
} from 'src/v2/features/verification/constants';

export const useController = () => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {AppStylesV2} = useTheme();
  const {params} = useRoute();
  const {transId, random} = (params || {}) as INafathChangeMobileGuideParams;

  const upgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const loginMobile = useSelector(getMobile);
  const poiNumber = useSelector(getPoiNumber);
  const poiType = Util.Functions.getPoiType(poiNumber);

  const [loading, setLoading] = useState(false);

  const fallBackToLogin = useCallback(() => {
    dispatch(ClearLoginProcessDataAction());
    (navigation as any).navigate(PublicRoutes.AUTHENTICATION.LOGIN);
  }, [dispatch, navigation]);


  const navigateToNafath = useCallback(
    (transId: string, random: string) => {
    navigation.dispatch(StackActions.replace(PublicRoutes.AUTHENTICATION.CHANGE_MOBILE_NAFATH, {
        transId,
        random,
        purpose: nafathPurpose.UPDATE_PHONE_NUMBER,
        source: nafathSource.PRE_LOGIN,
        nafathPurposeId: 'Change Mobile Verification',
      }));
    },
    [navigation]
  );


  const onConfirm = useCallback(async () => {
    try {
      setLoading(true);
      if (transId && random) {
        navigateToNafath(transId, random);
        return;
      }
      const response =
        await API.API_Calls.UpdateMobileNumber.initiateMobileChange({
          newMobileNumber: loginMobile,
          poiNumber,
          poiType,
        });

      if (response.withError === true) {
        fallBackToLogin();
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        if (response.body.isTahakookVerified) {
          if (response.body.verificationMethod === 'NAFATH') {
            const {nafath = {}} = response.body ?? {};
            const {random} = nafath;
            navigateToNafath(response.header.requestId, random);
          } else if (response.body.verificationMethod === 'ABSHER') {
            (navigation as any).navigate(
              PublicRoutes.AUTHENTICATION.LOGIN_CHANGE_MOBILE_VERIFICATION
            );
          }
        } else {
          fallBackToLogin();
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        }
      }
    } catch (e: any) {
      fallBackToLogin();
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [
    navigation,
    loginMobile,
    poiNumber,
    poiType,
    dispatch,
    transId,
    random,
    navigateToNafath,
    fallBackToLogin,
  ]);

  const handleButtonPress = useCallback(async () => {
    const supported = await isNafathAppInstalled();
    await Linking.openURL(
      supported ? nafathAppUri || '' : nafathStoreUrl || ''
    );
  }, []);

  const {title, message, iconName} = useMemo(() => {
    // Check if this is a dormant flow
    const isDormant = ['Dormant', 'DormantUnclaimed'].includes(
      (upgradeConsumerRules as any)?.kycRequiredReason
    );

    const getIconName = () => {
      if (isDormant) {
        return 'accountVerification';
      }
      return 'SuccessAlt';
    };

    if (isDormant) {
      return {
        title: 'LoginReg.NafathVerify.Dormant.Title',
        message: 'LoginReg.NafathVerify.Dormant.Description1',
        iconName: getIconName(),
      };
    }
    return {
      title: 'neopLogin.LoginSet.Title',
      message: 'neopLogin.LoginSet.Description1',
      iconName: getIconName(),
    };
  }, [(upgradeConsumerRules as any)?.kycRequiredReason]);

  const nafathVerificationItem: IVerificationProps = useMemo(
    () => ({
      icon: require('src/assets/img/nafath.png'),
      title: t('neopLogin.LoginSet.Label1'),
      description: t('neopLogin.LoginSet.Description2'),
      status: t('LoginReg.Verification1.Status1'),
      isVerified: false,
      Page: VerificationScreenNames.NAFATH_VERIFICATION,
      timeline: {
        stepperCircleColor: AppStylesV2.background_default,
        stepperCircleTextStyle: {
          color: AppStylesV2.content_paragraph,
        },
        steps: [
          {
            label: t('neopLogin.LoginSet.Label2'),
            actionButton: {
              label: {key: 'Install.Button'},
              size: 'small',
              icon: 'DownloadV2',
              action: handleButtonPress,
            },
          },
          {label: t('neopLogin.LoginSet.Label3')},
          {label: t('neopLogin.LoginSet.Label4')},
        ],
      },
    }),
    [t, AppStylesV2, handleButtonPress]
  );

  return {
    loading,
    onConfirm,
    title,
    message,
    iconName,
    nafathVerificationItem,
  };
};
