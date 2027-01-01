//@flow
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import {
  GAME_STATE,
  GAME_TYPE,
} from 'src/features/transactionsGame/util/constants';
import {Util} from 'src/util';

import {STATE} from './constants';
import type {Props, State} from './types';
import {useTranslation} from 'react-i18next';

//$FlowFixMe
export const useController = (props: Props) => {
  const [state, setState] = useState<State | void>();

  const lottieRef = useRef(null);

  const opacity = useSharedValue(0);
  const glow = useSharedValue(0);

  const {t} = useTranslation();

  const {
    box,
    data,
    gameType,
    isLastBox,
    selectedBox,
    percentages,
    gameState,
    rewardWon,
    setGameState,
    handleShuffle,
    prizeGameMPValue,
  } = props;

  const value = percentages[box - 1];

  const config = useMemo(() => {
    if (gameType === GAME_TYPE.CASHBACK) {
      return {
        framesCount: 26,
        source: require('src/assets/lottie/CashbackBox.lottie'),
      };
    }
    if (value === 0) {
      return {
        framesCount: 59,
        source: require('src/assets/lottie/PrizeBoxEmpty.json'),
      };
    }
    return {
      framesCount: 59,
      source: require('src/assets/lottie/PrizeBox.json'),
    };
  }, [gameType, value]);

  const evaluatedValue = selectedBox ? rewardWon : value;
  let boxValue = useMemo(() => {
    if (gameType === GAME_TYPE.PRIZE) {
      return Number(evaluatedValue) === 0
        ? `${Util.Functions.AbbreviateNumber(prizeGameMPValue)} ${t('AddMoney.TopUp3.Label1')}`
        : Util.Functions.AbbreviateNumber(evaluatedValue);
    }
    return `${evaluatedValue}%`;
  }, [evaluatedValue, gameType, prizeGameMPValue, t]);

  useEffect(() => {
    lottieRef.current?.reset?.();
    if (gameType === GAME_TYPE.PRIZE) {
      const timer = setTimeout(() => {
        setState(STATE.OPENING);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (selectedBox === box) {
      setState(STATE.REVEAL);
    }
  }, [box, selectedBox]);

  useEffect(() => {
    if (state === STATE.OPENING) {
      lottieRef.current?.play();
    } else if (state === STATE.CLOSING) {
      lottieRef.current?.play(config.framesCount, 0);
    } else if (state === STATE.REVEAL) {
      lottieRef.current?.play(0, config.framesCount);
    }
  }, [state]);

  useEffect(() => {
    if (gameState === GAME_STATE.PLAYING) {
      setState(STATE.CLOSING);
    }
  }, [gameState]);

  const glowStyle = useAnimatedStyle(() => {
    return {opacity: glow.value};
  });

  const percentageStyle = useAnimatedStyle(() => {
    return {opacity: opacity.value};
  });

  const animatedStyle = useAnimatedStyle(() => ({
    position: 'absolute',
    left: data.x.value,
    top: data.y.value,
    zIndex: data.zIndex.value,
    transform: [
      {scale: data.scale.value},
      {rotateZ: `${data.rotation.value}deg`},
    ],
  }));

  const onAnimationFinish = useCallback((isCancelled: boolean) => {
    if (isCancelled) {
      return;
    }

    if (state === STATE.OPENING) {
      opacity.value = withTiming(1, {duration: 300});
      setGameState(GAME_STATE.READY);
    } else if (state === STATE.CLOSING) {
      opacity.value = withTiming(0, {duration: 1200}, (finished) => {
        if (isLastBox && finished) {
          runOnJS(handleShuffle)();
        }
      });
    } else if (state === STATE.REVEAL) {
      opacity.value = withTiming(1, {duration: 100});
      glow.value = withTiming(1, {duration: 1000, easing: Easing.elastic()});
    }
  }, [isLastBox, state, handleShuffle]);

  return {
    opacity,
    glow,
    state,
    config,
    boxValue,
    evaluatedValue,
    lottieRef,
    onAnimationFinish,
    glowStyle,
    percentageStyle,
    animatedStyle,
  };
};
