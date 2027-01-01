import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  Animated,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import i18n from 'src/i18next/i18n';
import languageUtil from 'urpay/utils/languageUtil';
import {Util} from 'src/util';
import {PublicRoutes} from 'src/routes/RoutesList';
import { LottieAnimationName } from 'src/v2/components/atoms/media/lottie/constants';

export type OnBoardingSlide = {
  id: number;
  img: LottieAnimationName;
  title: string;
  description: string;
};

export const useController = () => {
  const navigation = useNavigation();
  const {width} = Util.Functions.GetDeviceDimensions();

  const onBoardingData: OnBoardingSlide[] = useMemo(
    () => [
      {
        id: 0,
        img: "Landing_walletAndCoins" ,
        title: 'Login.Slider.Title1',
        description: 'Login.Slider.Decription1',
      },
      {
        id: 1,
        img: 'Landing_rocket',
        title: 'Login.Slider.Title2',
        description: 'Login.Slider.Decription2',
      },
      {
        id: 2,
        img: 'Landing_oneStop',
        title: 'Login.Slider.Title3',
        description: 'Login.Slider.Decription3',
      },
    ],
    []
  );

  const BOARDING_SCREEN_LENGTH = onBoardingData.length;
  const initSelectedIndex =
    Platform.OS === 'android' && languageUtil.isRTL() ? 1 : 0;
  const [selectedIndex, setSelectedIndex] = useState<number>(initSelectedIndex);

  const textFadeAnimation = useRef(new Animated.Value(1));
  const textFadeInAnimation = Animated.timing(textFadeAnimation.current, {
    toValue: 1,
    duration: 200,
    useNativeDriver: true,
  });

  const isGetStarted = selectedIndex === onBoardingData.length - 1;

  useEffect(() => {
    AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.SHOW_TOUR, 'false');
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (Platform.OS === 'android' && i18n.language === 'ar') {
        setSelectedIndex(0);
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const next = () => {
    if (selectedIndex !== BOARDING_SCREEN_LENGTH - 1) {
      setSelectedIndex((index) => index + 1);
    } else {
      (navigation as any).reset({
        index: 0,
        routes: [{name: PublicRoutes.AUTHENTICATION.LANDING_AUTHENTICATION}],
      });
    }
  };

  const skip = () => {
    (navigation as any).reset({
      index: 0,
      routes: [{name: PublicRoutes.AUTHENTICATION.LANDING_AUTHENTICATION}],
    });
  };

  const setSelected = useCallback((index: number) => {
    setSelectedIndex(index);
  }, []);

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentWidth =
      event.nativeEvent.contentSize.width / onBoardingData.length;
    const offsetPercentage = event.nativeEvent.contentOffset.x / contentWidth;
    const offsetNumber = offsetPercentage - selectedIndex;
    const opacity = offsetNumber < 0 ? offsetNumber * -1 : offsetNumber;
    textFadeAnimation.current.setValue(1 - opacity);
  };

  return {
    width,
    onBoardingData,
    BOARDING_SCREEN_LENGTH,
    selectedIndex,
    setSelected,
    next,
    skip,
    onScroll,
    isGetStarted,
    textFadeAnimation,
    textFadeInAnimation,
  };
};
