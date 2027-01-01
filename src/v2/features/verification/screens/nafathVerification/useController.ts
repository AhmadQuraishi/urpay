import {useCallback, useEffect, useMemo} from 'react';
import {useRoute} from '@react-navigation/core';
import {Linking} from 'react-native';
import {useNafath} from '../../hooks/useNafath';
import {useNafathEmitter} from '../../hooks/useNafathEmitter';
import {
  isNafathAppInstalled,
  nafathAppUri,
  nafathStoreUrl,
} from '../../constants';
import {useTheme} from 'src/Theme/useTheme';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import {FIREBASE_REGISTRATION_FLOW} from 'src/firebase/constant';

export const useNafathVerificationController = () => {
  const {params} = useRoute();
  const {random} = params || ({} as any);
  const {AppStylesV2} = useTheme();
  const {
    initiateNafathConsumerVerification,
    isNumberExpired,
    isLoading,
    nafathBodyRes,
    handleBackAction,
    handleCancelAction,
    getNafathRequestStatus,
  } = useNafath();

  useNafathEmitter({getNafathRequestStatus});

  useEffect(() => {
    (async () => {
      if (!random) {
        await initiateNafathConsumerVerification();
      }
    })();
  }, [random, initiateNafathConsumerVerification]);

  const handleButtonPress = useCallback(async () => {
    const supported = await isNafathAppInstalled();
    const url = supported ? nafathAppUri : nafathStoreUrl;
    if (typeof url === 'string') {
      await Linking.openURL(url);
    }

    // Add analytics tracking
    analyticsService.logEvent(FIREBASE_REGISTRATION_FLOW.REGISTRATION, {
      steps: FIREBASE_REGISTRATION_FLOW.STEPS.NAFATH.OPEN_APP,
    });
  }, []);

  const handleResendAction = useCallback(async () => {
    await initiateNafathConsumerVerification();
  }, [initiateNafathConsumerVerification]);

  const stepsContents = useMemo(
    () => [
      {
        iconName: require('../../../../../assets/img/nafath.png'),
        TextContent: 'NafathVerf.IconicButton1',
        iconFill: AppStylesV2.background_light,
      },
      {
        iconName: 'Mobile',
        TextContent: 'NafathVerf.IconicButton2',
        iconFill: AppStylesV2.background_light,
        bgColor: AppStylesV2.background_warning,
      },
      {
        iconName: 'URPayLogoPic',
        TextContent: 'NafathVerf.IconicButton3',
        iconFill: AppStylesV2.background_light,
        bgColor: AppStylesV2.background_accent,
      },
    ],
    [AppStylesV2]
  );

  return {
    isNumberExpired,
    isLoading,
    nafathBodyRes,
    random,
    handleButtonPress,
    handleBackAction,
    handleCancelAction,
    stepsContents,
    handleResendAction,
  };
};
