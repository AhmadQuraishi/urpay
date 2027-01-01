import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Animated, StatusBar, View } from 'react-native';
import LottieReactView from 'lottie-react-native';
import { useTranslation } from 'react-i18next';
import i18n from 'i18next';
import { useCustomTheme } from 'urpay/hooks';
import AppContext from 'urpay/utils/AppContext';
import { Util } from 'urpay/utils';
import AsyncImageBackgorund from 'src/components/AsyncImageBackground';
import { useTheme } from 'src/Theme/useTheme';
import Text from 'src/v2/components/atoms/text';
import createStyles from './styles';

const SplashScreen = () => {
  const { t } = useTranslation();
  const { AppStylesV2 } = useTheme();
  const theme = useCustomTheme();
  const remoteSplash = AppContext.getRemoteSplash();
  const { width } = Util.Functions.GetDeviceDimensions();
  const animation = useRef(new Animated.Value(0)).current;
  const [showLoader, setShowLoader] = useState(false);
  const styles = useMemo(
    () => createStyles(AppStylesV2, width),
    [AppStylesV2, width]
  );

  useEffect(() => {
    StatusBar.setTranslucent(true);
    Animated.timing(animation, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();

    const loaderTimeout = setTimeout(() => setShowLoader(true), 20000);
    return () => {
      clearTimeout(loaderTimeout);
      StatusBar.setTranslucent(false);
    };
  }, [animation]);

  const splash = theme.splash;
  const title = splash
    ? splash[`title_${i18n.language}`] || splash.title_en
    : undefined;
  const subTitle = splash
    ? splash[`subTitle_${i18n.language}`] || splash.subTitle_en
    : undefined;
  const isDark =
    AppContext.get(Util.Constants.THEME.IS_DARK, true)?.isDark || false;
  const remoteSplashUrl = isDark
    ? remoteSplash?.['url@dark'] || remoteSplash?.url
    : remoteSplash?.url;

  if (remoteSplashUrl) {
    return (
      <View style={styles.remoteContainer}>
        <LottieReactView
          source={{ uri: remoteSplashUrl }}
          resizeMode="cover"
          style={styles.remoteAnimation}
          autoPlay
          loop={false}
          speed={1}
        />
      </View>
    );
  }

  return (
    <Animated.View style={[styles.splashContainer, { opacity: animation }]}>
      {/* AsyncImageBackgorund */}
      <AsyncImageBackgorund
        asyncFunction={splash?.bgImage ? splash.getBase64 : undefined}
        style={[
          styles.splashBackground,
          splash?.bgColor ? { backgroundColor: splash.bgColor } : undefined,
        ]}
      >
        {showLoader && (
          <ActivityIndicator
            size="small"
            color={AppStylesV2.content_inverted}
            style={styles.loader}
          />
        )}
        {!splash?.logo1 && (
          <LottieReactView
            source={require('src/assets/lottie/urpaySplashNew.json')}
            resizeMode="contain"
            style={styles.logo}
            autoPlay
            loop={false}
          />
        )}
        {title && (
          <Text
            label={title}
            textSize="M"
            weight="bold"
            color={AppStylesV2.content_inverted}
            style={styles.title}
          />
        )}
        {subTitle && (
          <Text
            label={subTitle}
            textSize="XS"
            color={AppStylesV2.content_inverted}
            style={styles.subTitle}
          />
        )}
        <Text
          label={t('Login.License.Hint')}
          textSize="XS"
          align="center"
          color={AppStylesV2.content_inverted}
          style={styles.license}
        />
      </AsyncImageBackgorund>
    </Animated.View>
  );
};

export default SplashScreen;
