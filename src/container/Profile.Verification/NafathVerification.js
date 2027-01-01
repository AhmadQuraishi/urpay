// @flow
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useContext} from 'react';
import {useTranslation} from 'react-i18next';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {
  DeviceEventEmitter,
  Linking,
  Platform,
  View,
  Dimensions,
  AppState,
  ActivityIndicator,
} from 'react-native';
import Text from '../../components/Text';
import PageContainer from '../../components/PageContainer';
import Button from '../../components/ButtonV2';
import Steps from '../../components/Steps';
import VerificationStyles from './Style/Verification.style';
import {OTP_ResendAction} from '../../components/OTPV2/resendAction';
import _ from 'lodash';
import {Util} from 'urpay/utils';
import {AppHeader} from '../../components/AppHeaderV2';
import {AppStylesV2} from '../../AppV2.style'; // issue
import TextV2 from '../../components/TextV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {useDispatch, useSelector} from 'react-redux';
import {
  getMobile,
  getPoiNumber,
  getUserConsumerId,
  getUserDetails,
  getUserUpgradeConsumerRules,
} from '../../redux/redux.selectors';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes, PublicRoutes} from '../../routes/RoutesList';
import {ClearLoginProcessDataAction, SetToast} from 'src/redux/redux.actions';
import API from '../../api';
import {crashlyticsRecordError} from '../../util';
import AppContext, {NEW_MOBILE_NUMBER} from '../../util/AppContext';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import {FIREBASE_REGISTRATION_FLOW} from 'src/firebase/constant';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const windowWidth = Dimensions.get('window').width;

export const PURPOSE = {
  NAFATH_NEEDED: 'NAFATH_NEEDED',
  UPGRADE_TIER: 'UPGRADE_TIER',
  UPDATE_PHONE_NUMBER: 'UPDATE_PHONE_NUMBER',
};
export const SOURCE = {
  PRE_LOGIN: 'PRE_LOGIN',
  AFTER_LOGIN: 'AFTER_LOGIN',
};

export const StepsContents = [
  // double check it later !!
  {
    iconName: require('../../assets/img/nafath.png'),
    TextContent: 'NafathVerf.IconicButton1',
    iconFill: AppStylesV2.content_inverted,
  },
  {
    iconName: 'Mobile',
    TextContent: 'NafathVerf.IconicButton2',
    iconFill: AppStylesV2.content_inverted,
    bgColor: AppStylesV2.primary,
  },
  {
    iconName: 'URPayLogoPic',
    TextContent: 'NafathVerf.IconicButton3',
    iconFill: AppStylesV2.content_inverted,
    bgColor: AppStylesV2.primary,
  },
];
export const url = Platform.select({
  ios: 'nafath://home',
  android: 'nic://nafath',
});
export const storeUrl = Platform.select({
  ios: 'https://apps.apple.com/qa/app/%D9%86%D9%81%D8%A7%D8%B0-nafath/id1598909871',
  android:
    'https://play.google.com/store/apps/details?id=sa.gov.nic.myid&gl=US&pli=1',
});
export const NafathVerification = (props) => {
  const {AppStylesV2} = useTheme();
  const VerificationStyle = useStyle(VerificationStyles);
  const multiStepContext = useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const eventRef = React.useRef();
  const timerRef = React.useRef();
  const timeAttepts = React.useRef(0);
  const counter = React.useRef(0);
  const hasHandledTerminalResultRef = React.useRef(false);
  const [isNumberExpired, setNumberExpired] = React.useState(false);
  const userConsumerId = useSelector(getUserConsumerId);
  const upgradeConsumerRules = useSelector(getUserUpgradeConsumerRules);
  const userDetails = useSelector(getUserDetails);
  const customerMobile = useSelector(getMobile);
  const newMobileNumber = AppContext.get(NEW_MOBILE_NUMBER);

  const poiNumber = useSelector(getPoiNumber);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [nafathBodyRes, setNafathBodyRes] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(false);
  const lastCall = React.useRef(null);
  const [mobileChangedSuccess, setMobileChangedSuccess] = React.useState(false);
  const getPurpose = React.useCallback(() => {
    if (userDetails?.isNafathNeeded) {
      return PURPOSE.NAFATH_NEEDED;
    } else if (upgradeConsumerRules.requiresNafath) {
      return PURPOSE.UPGRADE_TIER;
    } else if (props?.purpose === PURPOSE.UPDATE_PHONE_NUMBER)
      return PURPOSE.UPDATE_PHONE_NUMBER;
  }, []);

  const getSource = React.useCallback(() => {
    if (props?.purpose === PURPOSE.UPDATE_PHONE_NUMBER) {
      return props?.source;
    }
    return null;
  }, []);

  const purpose = React.useRef(getPurpose()).current;
  const source = React.useRef(getSource()).current;

  React.useEffect(() => {
    const appStateSubscription = AppState.addEventListener(
      'change',
      onAppStateChange
    );

    upgradeConsumerRules.requiresNafath &&
      analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
        steps: FIREBASE_REGISTRATION_FLOW.STEPS.NAFATH.VIEW,
      });

    return () => {
      appStateSubscription.remove();
    };
  }, []);

  React.useEffect(() => {
    if (!props?.random) {
      (async () => await initiateNafathConsumerVerification())();
    }
  }, []);
  const callConsumerDetails = () => {
    try {
      Util.SharedProcess.GetConsumerDetails(userConsumerId, false, true).then();
    } catch {
      crashlyticsRecordError(
        new Error('NafathVerification, callConsumerDetails Failed,')
      );
    }
  };

  const preLogin = async () => {
    const response = await API.API_Calls.Authentication.preLogin({
      mobile: customerMobile,
      poiNum: poiNumber,
    });
    setMobileChangedSuccess(response.body.isMobileChanged === false);
  };
  const fetchConsumerDetails = () => {
    try {
      if (lastCall) {
        const now = new Date();
        let seconds = parseInt((now - lastCall.current) / 1000);
        if (seconds < 15) {
          return;
        }
      }
      lastCall.current = new Date();
      if (userDetails?.isNafathNeeded) {
        callConsumerDetails();
      }
      if (upgradeConsumerRules.requiresNafath) {
        Util.SharedProcess.getUpgradeConsumerRules().then((response) => {
          if (purpose === PURPOSE.UPGRADE_TIER && !response.requiresNafath) {
            callConsumerDetails();
          }
        });
      }
      if (purpose === PURPOSE.UPDATE_PHONE_NUMBER) {
        if (source === SOURCE.PRE_LOGIN) {
          preLogin().then();
        } else if (source === SOURCE.AFTER_LOGIN) {
          callConsumerDetails();
        }
      }
    } catch {
      crashlyticsRecordError(
        new Error('NafathVerification, fetchConsumerDetails Failed')
      );
    }
  };
  const checkNafatch = (force = false, errorCode) => {
    if (purpose === PURPOSE.UPDATE_PHONE_NUMBER) {
      if (
        source === SOURCE.AFTER_LOGIN &&
        newMobileNumber === userDetails?.mobile
      ) {
        callbackHandle(true);
        clearInterval(timerRef.current);
      } else if (source === SOURCE.PRE_LOGIN && mobileChangedSuccess) {
        callbackHandle(true);
        clearInterval(timerRef.current);
        AppContext.put(NEW_MOBILE_NUMBER, null);
      }
    } else if (
      !userDetails?.isNafathNeeded &&
      !upgradeConsumerRules.requiresNafath
    ) {
      callbackHandle(true);
      clearInterval(timerRef.current);
    } else if (force) {
      callbackHandle(false, errorCode);
    }
  };

  const getErrorMessage = (errorCode) => {
    switch (purpose) {
      case PURPOSE.UPDATE_PHONE_NUMBER:
        return t('LogIn&Register.urpayLogN.ErrorMsg2');
      case PURPOSE.NAFATH_NEEDED:
      case PURPOSE.UPGRADE_TIER:
      default:
        return errorCode
          ? API.getErrorMessage(errorCode)
          : t('Verification.ErrorMsg2');
    }
  };

  const callbackHandle = (nafathSuccess, errorCode) => {
    if (hasHandledTerminalResultRef.current) {
      return;
    }

    hasHandledTerminalResultRef.current = true;
    clearInterval(timerRef.current);

    if (nafathSuccess) {
      dispatch(SetToast(t('Verification.SuccessMsg1'), 'success'));
    } else {
      const errorMessage = getErrorMessage(errorCode);
      dispatch(SetToast(errorMessage, 'danger'));
    }

    if (purpose === PURPOSE.UPGRADE_TIER) {
      try {
        if (nafathSuccess) {
          analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
            steps: FIREBASE_REGISTRATION_FLOW.STEPS.NAFATH.SUCCESS,
          });
        } else {
          analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
            steps: FIREBASE_REGISTRATION_FLOW.STEPS.NAFATH.FAILED,
          });
          crashlyticsRecordError(
            errorCode,
            FIREBASE_REGISTRATION_FLOW.REGISTRATION_NAFATH
          );
        }
      } catch (error) {}
    }

    _.delay(() => {
      try {
        if (purpose === PURPOSE.NAFATH_NEEDED)
          return navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
        else if (purpose === PURPOSE.UPGRADE_TIER)
          return multiStepContext.setActiveVerificationStep(0);
        else if (
          purpose === PURPOSE.UPDATE_PHONE_NUMBER &&
          source === SOURCE.PRE_LOGIN
        )
          return navigation.navigate(PrivateRoutes.CHANGE_MOBILE.Success);
        else if (
          purpose === PURPOSE.UPDATE_PHONE_NUMBER &&
          source === SOURCE.AFTER_LOGIN
        )
          return navigation.navigate(
            PrivateRoutes.DASHBOARD.PROFILE_CHANGE_MOBILE_SUCCESS
          );
      } catch {
        crashlyticsRecordError(
          new Error('NafathVerification callbackHandle Func  Failed')
        );
      }
    }, 3000);
  };

  React.useEffect(() => {
    checkNafatch();
  }, [userDetails, mobileChangedSuccess]);

  const initiateNafathConsumerVerification = async () => {
    try {
      setIsLoading(true);
      hasHandledTerminalResultRef.current = false;
      const response =
        await API.API_Calls.Authentication.initiateNafathConsumerVerification({
          purpose: props?.nafathPurposeId ?? 'Id Verification',
        });
      if (response.withError === true) {
        callbackHandle(false, response.errorCode);
      } else {
        setNafathBodyRes(response.body);
      }
    } catch (e) {
      callbackHandle(false, e.errorCode);
    } finally {
      setIsLoading(false);
    }
  };

  const onAppStateChange = async (nextAppState) => {
    if (nextAppState === 'active') {
      _.delay(async () => {
        try {
          fetchConsumerDetails();
        } catch {
          crashlyticsRecordError(
            new Error('NafathVerification onAppStateChange Func  Failed')
          );
        }
      }, 3000);
    }
  };

  React.useEffect(() => {
    eventRef.current = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.Nafath_Success,
      (res) => {
        try {
          const action = res !== 'nafath-id-verification-reject';
          callbackHandle(action);
          fetchConsumerDetails();
        } catch {
          crashlyticsRecordError(
            new Error('NafathVerification Notification Failed')
          );
        }
      }
    );
    return () => {
      eventRef.current.remove();
    };
  }, []);

  const handleBackAction = () => {
    if (purpose === PURPOSE.UPDATE_PHONE_NUMBER) {
      navigation.goBack();
    } else {
      multiStepContext.setActiveVerificationStep(0);
    }
  };
  const handleCancelAction = () => {
    if (purpose === PURPOSE.UPDATE_PHONE_NUMBER) {
      if (source === SOURCE.PRE_LOGIN) {
        dispatch(ClearLoginProcessDataAction());
        navigation.navigate(PublicRoutes.AUTHENTICATION.LOGIN);
      } else if (source === SOURCE.AFTER_LOGIN) {
        navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
      }
    } else
      userDetails?.isNafathNeeded
        ? navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD)
        : multiStepContext.setActiveVerificationStep(0);
  };
  React.useEffect(() => {
    if (nafathBodyRes?.random || props?.random) {
      hasHandledTerminalResultRef.current = false;
      setNumberExpired(false);
      timeAttepts.current = 6;
      counter.current = 1;
      timerRef.current = setInterval(() => {
        if (counter.current % 30 === 0) {
          fetchConsumerDetails();
          timeAttepts.current -= 1;
          if (timeAttepts.current <= 0) {
            clearInterval(timerRef.current);
            checkNafatch(true, 'timeout');
            setNumberExpired(true);
          }
        }
        counter.current += 1;
      }, 1000);
    }

    return () => {
      clearInterval(timerRef.current);
    };
  }, [nafathBodyRes?.random, props?.random]);

  return (
    <View
      {...getTestId('View.d3ab1d8f-0529-4a1a-93fe-486861762095')}
      style={{
        backgroundColor: AppStylesV2.background_default,
      }}>
      <AppHeader
        statusBarStyle={'dark-content'}
        headerText={t('nafath.verification')}
        leftIcon={
          upgradeConsumerRules.requiresNafath
            ? {
                icon: 'ArrowLeft',
                action: () => handleBackAction(),
              }
            : undefined
        }
        rightIcon={[
          {
            icon: 'Cancel',
            action: () => handleCancelAction(),
          },
        ]}
      />
      <PageContainer
        {...getTestId('PageContainer.05d4adbb-3743-4f7a-b53b-b711e026a635')}
        withPadding={true}
        withScroll={true}
        style={{paddingBottom: windowWidth}}
        withBottomPadding={true}
        bgColor={AppStylesV2.background_default}>
        <View
          {...getTestId('View.f6be4755-e9c1-4992-9fcf-eb24b0e6fc40')}
          style={VerificationStyle.Nafath.itemGroupContainer}>
          <PageSpace
            {...getTestId('PageSpace.d48a37df-d1d8-4cb6-8e6c-1a6dab889eea')}
            size={30}
          />
          <TextV2
            {...getTestId('TextV2.b1607a4d-a4f7-4914-903a-1f3d086dd320')}
            size={24}
            weight={10}
            align={'center'}
            style={{fontFamily: 'SF Pro', marginHorizontal: 0.5}}>
            {t('NafathVerf.Description')}
          </TextV2>
          <PageSpace
            {...getTestId('PageSpace.1fd21fdf-0232-4592-bdc1-9459ec1d127d')}
            size={30}
          />
          <View
            {...getTestId('View.63629962-0fcc-45e7-94cf-1cef293aeec0')}
            style={VerificationStyle.Nafath.circle}>
            <Text
              {...getTestId('Text.ecd3fc7d-69e7-4dbe-8463-28f9a384c43b')}
              color={
                isNumberExpired
                  ? AppStylesV2.content_paragraph
                  : AppStylesV2.content_action
              }
              weight={10}
              align={'center'}
              size={32}
              style={VerificationStyle.Nafath.randomNumber}>
              {isLoading && (
                <ActivityIndicator visible={isLoading} showViewLoader={true} />
              )}
              {props?.random ?? nafathBodyRes?.random}
            </Text>
          </View>
          <PageSpace
            {...getTestId('PageSpace.42489b6b-b5a3-45ff-b4cf-a9fbe0ee2d08')}
            size={35}
          />
          <View
            {...getTestId('View.be26a653-7eeb-40ba-8bcb-e91079aa412a')}
            style={{padding: 15}}>
            <Steps
              {...getTestId('Steps.42a2f0a1-933a-4201-8c6e-46536e98761c')}
              Contents={StepsContents}
              iconWidth={26}
              iconHeight={20}
              MarginTop={5}
              TextMaxWidth={140}
            />
          </View>
          <View {...getTestId('View.df480742-e7f1-46c4-bac8-4c5f85194ce4')}>
            {(nafathBodyRes?.random || props?.random) && (
              <OTP_ResendAction
                {...getTestId(
                  'OTP_ResendAction.b1f9d543-1e53-4873-bec1-96920b3d0408'
                )}
                action={null /*handelActions*/}
                forceResend={false}
                amount={3}
                title={
                  isNumberExpired === 0
                    ? t('NafathVerf.Hint1')
                    : t('NafathVerf.Hint')
                }
                resendButton={t('NafathVerf.resend')}
              />
            )}
          </View>
        </View>
        <PageSpace
          {...getTestId('PageSpace.7b03b0e3-16c3-4433-b49b-c53ed240b68f')}
          size={120}
        />
        <View
          style={{flex: 1}}
          {...getTestId('View.ffcf86c0-3702-4785-a64c-a139ee542155')}>
          <Button
            disabled={!nafathBodyRes?.random && !props?.random}
            style={VerificationStyle.Nafath.button}
            label={t('NafathVerf.PrimaryButton')}
            action={async () => {
              Linking.canOpenURL(url).then(async (supported) => {
                await Linking.openURL(supported ? url : storeUrl);
              });
              analyticsService.logEvent(
                FIREBASE_REGISTRATION_FLOW.REGISTRATION,
                {
                  steps: FIREBASE_REGISTRATION_FLOW.STEPS.NAFATH.OPEN_APP,
                }
              );
            }}
          />
        </View>
      </PageContainer>
    </View>
  );
};
