import {useFocusEffect, useNavigation} from '@react-navigation/core';
import {useKeepAwake} from '@sayem314/react-native-keep-awake';
import LottieReactView from 'lottie-react-native';
import React, {useCallback, useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import {AppHeader} from 'src/components/AppHeaderV2';
import PageContainer from 'src/components/PageContainer';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {CloseModal} from '../../components/CloseModel';
import ShowCircle from '../../components/ShowCircle';
import {convertToDecimal} from '../../utils';
import {useDisableAndroidBack} from '../../utils/disabledBackHandler';
import {useWalkingTrackerController} from './useStepTracker';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useTranslation} from 'react-i18next';
import IconsV2 from 'src/components/IconsV2';
import {getScreenHight, getScreenWidth} from 'urpay/utils/dimensionsUtil';

const WalkingTrackerScreen = () => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const {t} = useTranslation();
  useKeepAwake();
  useDisableAndroidBack();
  const closeModalRef = useRef<any>();
  const calculateGeoDistanceModelRef = useRef<any>();

  // const onComplete = useCallback(() => {
  //   sendUserData();
  // }, [navigation]);

  const {
    sessionWalkData,
    formattedTime,
    handleStopTimer,
    speed,
    onBack,
    error,
  } = useWalkingTrackerController();

  if (error) {
    return (
      <PageContainer bgColor={AppStylesV2.background_action}>
        <AppHeader
          type="ACTION"
          headerText={t('WRGame.Rank.Header')}
          leftIcon={{
            icon: 'cancel',
            action: () =>
              navigation.navigate(PrivateRoutes.MAIN_TABS.DASHBOARD_HOME),
          }}
        />
        <View style={styles.errorContainer}>
          <Text color={AppStylesV2.solid_color_30} size="18">
            {error}
          </Text>
        </View>
      </PageContainer>
    );
  }

  return (
    <PageContainer
      bgColor={AppStylesV2.background_action}
      withPadding={false}
      withBottomPadding={false}>
      <AppHeader
        type="ACTION"
        statusBarStyle="dark-content"
        headerText={t('WRGame.Rank.Header')}
        leftIcon={{icon: 'cancel', action: () => closeModalRef.current.open()}}
      />
      <View style={styles.container}>
        <Text color={AppStylesV2.content_inverted} size="64">
          {formattedTime}
        </Text>
        <View style={styles.metricsContainer}>
          <ShowCircle
            iconName="walkSteps"
            value={sessionWalkData.steps}
            unit={t('WRGame.Zone.Label1')}
          />
          <ShowCircle
            iconName="roadWay"
            value={`${convertToDecimal(sessionWalkData?.distance / 1000, 2)} km`}
            unit={t('WRGame.Zone.Label2')}
          />
          <ShowCircle
            iconName="caloriesIcon"
            value={sessionWalkData.calories}
            unit={t('WRGame.Zone.Label3')}
          />
        </View>
      </View>
      <View style={styles.animationContainer}>
        <LottieReactView
          source={require('../../assets/walking30.json')}
          style={styles.animation}
          resizeMode="cover"
          autoPlay
          loop
          speed={speed}
        />
        <View style={{position: 'absolute', bottom: -90, zIndex: -1}}>
          <IconsV2
            name={'isolateUpRays'}
            width={getScreenWidth()}
            height={getScreenHight()}
            style={{bottom: -150, opacity: 0.2, zIndex: -1}}
          />
        </View>
      </View>
      <CloseModal
        onAccept={onBack}
        onReject={() => {}}
        closeModalRef={closeModalRef}
      />
      {/* <CalculateGeoDistanceModel
        stepDistance={sessionWalkData.distance}
        calculateGeoDistanceModelRef={calculateGeoDistanceModelRef}
        onAccept={onComplete}
        onReject={onReject}
      /> */}
    </PageContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 24,
  },
  animationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  animation: {
    width: '100%',
    height: '100%',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});

export default WalkingTrackerScreen;
