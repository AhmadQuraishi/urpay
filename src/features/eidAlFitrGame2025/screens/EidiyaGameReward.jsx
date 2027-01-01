//@flow

import {useTranslation} from 'react-i18next';
import React, {
  useRef,
  useState,
  useLayoutEffect,
  useCallback,
  useEffect,
  Fragment,
} from 'react';
import {AppHeader} from 'src/components/AppHeaderV2';
import PageContainer from 'src/components/PageContainer';
import {useTheme} from 'src/Theme/useTheme';
import {useMemo} from 'react';
import {useFocusEffect, useNavigation} from '@react-navigation/core';
import type {Node, ElementRef} from 'react';
import {SuccessScreenV2} from '../../../components/SuccessScreen/index.tsx';
import ContentWrapper from 'src/components/SuccessScreen/components/ContentWrapper';
import Text from 'src/components/TextV2/TextV2';
import Container from 'src/components/SuccessScreen/components/Container';
import {PageSpace} from '../../../components/PageSpace/pageSpace.tsx';
import {
  View,
  findNodeHandle,
  UIManager,
  StyleSheet,
  Pressable,
  Platform,
} from 'react-native';
import ScoreDisplay from '../components/ScoreDisplay';
import {getScreenHight, getScreenWidth} from 'urpay/utils/dimensionsUtil';
import IconsV2 from 'src/components/IconsV2';
import GameCountdown from '../components/GameCountdown';
import Button from 'src/components/ButtonV2/index';
import {useStyle} from 'src/Theme/useStyle';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  interpolate,
  runOnJS,
} from 'react-native-reanimated';
import {FadeModal} from '../components/FadeModal';
import {GameInstructions} from '../components/GameInstructions';
import {useFlipAnimation} from '../hooks/useFlipAnimation';
import {PrivateRoutes} from '../../../routes/RoutesList';
import LottieView from 'src/components/LottieView';
import {Util} from 'urpay/utils';
import AppContext from 'urpay/utils/AppContext';
import GameContext from '../context/GameContext';
import moment from 'moment';
import delay from 'lodash/delay';
import {AmountCurrency} from '../../../components/AmountCurrency';
import {GameCardBack} from '../components/GameCardBack';
import {GameRewardContent} from '../components/GameRewardContent';
import {BottomStripes, TopStripes} from '../components/BackgroundStripes';
import {useCheckEidGameEligibility} from '../hooks/useCheckEidGameEligibility';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../../components/SliderModalV2/sliderModalV2';
import {NotEligibleModal} from '../components/NotEligibleModal.js';
import {useReferralCode} from '../../../container/rewards/hooks/useReferralCode';
import {getInviteFriendLink} from '../../../container/rewards/hooks/useLink';
import {useSelector} from 'react-redux';
import {getUserConsumerId} from 'urpay/redux/redux.selectors/userDetails.selector';
import {useExecuteEidGame} from '../hooks/useExecuteEidGame';
import {CenterContent} from '../components/CenterContent';
import {RewardShareViewShot} from '../components/RewardShareViewShot';
import {useRewardButtons} from '../hooks/useRewardButtons';
import {RewardBackground} from '../components/RewardBackground';

export const EidiyaGameReward = (): Node => {
  const maxPoints = GameContext.getMaxScore();
  const userPoints = GameContext.getAccumulatedScore();
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {referralCode, shareReferralCode, copyReferralCode} = useReferralCode();
  const navigation = useNavigation();
  const [topPosition, setTopPosition] = useState(-40);
  const [showShareView, setShowShareView] = useState(false);

  const lottieRef = useRef(null);
  const capturedUri = useRef<string | null>(null);
  const styles = useStyle(style);
  const userConsumerId = useSelector(getUserConsumerId);

  const [modalVisible, setModalVisible] = useState(false);
  const [unlockedGift, setUnlockedGift] = useState(false);
  const [amount, setAmount] = useState(0);
  const [nextPlayTime, setNextPlayTime] = useState(
    GameContext.getNextPlayTime()
  );
  const numberOfAttemptsRemaining = GameContext.getNumberOfAttemptsRemaining();
  const isBudgetConsumed = useRef(false);
  const isTargetWalletEligible = useRef(true);
  const notEligibleRef = useRef(null);

  const {checkBudgetConsumed} = useCheckEidGameEligibility();
  const {executeEidGame} = useExecuteEidGame();

  const haveReachedMaxPoints = useMemo(
    () => userPoints >= maxPoints,
    [userPoints, maxPoints]
  );
  useEffect(() => {
    (async () => {
      const response = await checkBudgetConsumed();
      if (response) {
        isBudgetConsumed.current = response.isBudgetConsumed;
        isTargetWalletEligible.current = response.isTargetWalletEligible;
      }
    })();
  }, []);

  const isDark = useMemo(
    () => AppStylesV2.background_default === '#131922',
    [AppStylesV2.background_default]
  );

  const handleCaptureImage = async (uri: string) => {
    await Util.Functions.ShareImage(
      t('SuccessMsg.Title'),
      uri,
      undefined,
      'Urpay App'
    );
    setShowShareView(false);
  };

  const {isCardFlipped, handleFlipCard, frontAnimatedStyle, backAnimatedStyle} =
    useFlipAnimation();

  const handleUpdateNextPlayTime = useCallback(() => {
    const newTime = moment()
      .add(GameContext.getPlayAfterWinningInHours(), 'hours')
      .unix();
    GameContext.put('nextPlayTime', newTime);
  }, []);

  const leftIcon = useMemo(
    () => ({
      icon: 'EidInfo',
      action: () => setModalVisible(true),
      size: 16,
    }),
    []
  );

  const rightIcon = useMemo(
    () => [
      {
        icon: 'Cancel',
        action: () => navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD),
      },
    ],
    [navigation]
  );

  const {
    primaryButtonLabel,
    secondaryButtonLabel,
    primaryButtonAction,
    secondaryButtonAction,
    showSecondaryButton,
    isButtonDisabled,
  } = useRewardButtons({
    unlockedGift,
    haveReachedMaxPoints,
    numberOfAttemptsRemaining,
    nextPlayTime,
    isBudgetConsumed,
    isTargetWalletEligible,
    notEligibleRef,
    setShowShareView,
    userConsumerId,
    referralCode,
  });

  const handleTimeUp = useCallback(() => {
    setNextPlayTime(null);
  }, []);

  useEffect(() => {
    (async () => {
      if (haveReachedMaxPoints) {
        const response = await executeEidGame();
        if (response?.prizeAmount?.value) {
          setAmount(response.prizeAmount.value);
          handleUpdateNextPlayTime();
          setUnlockedGift(true);
          delay(() => {
            lottieRef.current?.play();
            handleFlipCard();
            delay(() => {
              GameContext.setAccumulatedScore(0, false);
            }, 800);
          }, 1000);
        }
      }
    })();
  }, [haveReachedMaxPoints]);

  return (
    <RewardBackground
      source={
        isDark
          ? require('../assets/EidGameRewardBgDark.png')
          : require('../assets/EidGameRewardBg.png')
      }
      style={styles.pageContainer}>
      <View style={styles.headerContainer}>
        <AppHeader
          headerText={t('Eidiya.Try.Header')}
          leftIcon={leftIcon}
          rightIcon={rightIcon}
          type="ACTION"
          headerBackground="transparent"
        />
      </View>
      {unlockedGift && (
        <View style={styles.confettiContainer}>
          <LottieView
            name="EidConfetti"
            style={styles.confettiAnimation}
            ref={lottieRef}
          />
        </View>
      )}
      <View style={styles.mainContentContainer}>
        <PageSpace size={getScreenHight(20)} />
        <CenterContent
          isGiftReceived={unlockedGift}
          nextPlayTime={nextPlayTime}
          haveReachedMaxPoints={haveReachedMaxPoints}
          amount={amount}
          frontAnimatedStyle={frontAnimatedStyle}
          backAnimatedStyle={backAnimatedStyle}
          onTimeUp={handleTimeUp}
        />

        <View style={styles.flexSpacer} />
        <View style={styles.buttonContainer}>
          {showSecondaryButton && (
            <Fragment>
              <Button
                label={secondaryButtonLabel}
                type="secondary"
                action={secondaryButtonAction}
              />
              <PageSpace size={10} />
            </Fragment>
          )}
          <Button
            label={primaryButtonLabel}
            type="primary"
            action={primaryButtonAction}
            disabled={isButtonDisabled}
          />
          <PageSpace size={AppStylesV2.page_padding * 2} />
        </View>
      </View>
      <FadeModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        title={t('Eidiya.Tuto.Title2')}>
        <GameInstructions isModal />
      </FadeModal>

      <NotEligibleModal ref={notEligibleRef} />

      {showShareView && (
        <RewardShareViewShot
          onCaptureImage={handleCaptureImage}
          isGiftReceived={true}
          haveReachedMaxPoints={true}
          amount={amount}
          frontAnimatedStyle={{opacity: 0}}
          backAnimatedStyle={{
            marginTop: -200,
            opacity: 1,
            transform: [{rotateY: '0deg'}],
          }}
        />
      )}
    </RewardBackground>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    headerContainer: {zIndex: 20},
    layer: {
      height: 25,
      width: getScreenWidth(),
      backgroundColor: AppStylesV2.background_action,
      position: 'absolute',
      bottom: 0,
      zIndex: 25,
    },
    pageContainer: {
      flex: 1,
    },
    mainContentContainer: {
      flex: 1,
      flexDirection: 'column',
    },
    centerContent: {alignItems: 'center'},
    flexSpacer: {
      flex: 1,
    },
    buttonContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
      width: getScreenWidth(),
    },
    cardContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    },
    cardDimensions: {
      width: getScreenWidth(),
      height: 200,
    },
    cardImage: {
      resizeMode: 'contain',
    },
    scoreDisplayContainer: {
      position: 'absolute',
    },
    contentContainer: {
      gap: 20,
      alignItems: 'center',
    },
    confettiContainer: {
      top: 0,
      height: getScreenHight(40),
      position: 'absolute',
      zIndex: 10,
    },
    confettiAnimation: {
      width: getScreenWidth(),
      resizeMode: 'contain',
    },
  });
