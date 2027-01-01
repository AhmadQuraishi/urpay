//@flow
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  cancelAnimation,
  Easing,
  runOnJS,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {useRoute} from '@react-navigation/native';
import {shuffle} from 'lodash';

import API from 'src/api';
import {
  BOX_SIZE,
  SPACING_X,
  SPACING_Y,
  WIDTH,
} from 'src/features/transactionsGame/screens/game/constants';
import {
  GAME_STATE,
  GAME_TYPE,
} from 'src/features/transactionsGame/util/constants';
import {PrivateRoutes} from 'src/routes/RoutesList';
import type {PrizeTransferType} from 'src/features/transactionsGame/api/types';
import {SetToast} from 'src/redux/redux.actions';

type Order = number[];

export type GameResult = {
  rewardBoxValue?: number,
  rewardWon: number,
  remainingCount?: number,
  transferType?: PrizeTransferType,
};

const columns = 3;
const CENTER_X = (WIDTH - BOX_SIZE) / 2;
const MAX_SCALE = 1.8;

const ANGLE = 5;
const TIME = 150;
const EASING = Easing.elastic(1);

const DURATION = 350;
const SHUFFLE_DURATION = 500;

//$FlowFixMe
export const useController = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();

  const {percentages = [], item = {}, gameType, prizeId} = route.params || {};

  const initialOrder = useMemo(() => {
    return percentages.map((_, i) => i + 1);
  }, [percentages]);

  const [selectedBox, setSelectedBox] = useState<number | void>();
  const [shuffled, setShuffled] = useState(false);
  const [result, setResult] = useState<GameResult | {}>({});
  const [isShareSheet, setIsShareSheet] = useState(false);
  const [gameState, setGameState] = useState(
    gameType === GAME_TYPE.CASHBACK ? GAME_STATE.READY : GAME_STATE.TALLY
  );

  const order = useRef(initialOrder);
  const modalRef = useRef<any>(false);

  const canPlayMore = (result?.remainingCount ?? 0) > 0;

  const {CENTER_Y} = useMemo(() => {
    const rowsCount = Math.ceil(initialOrder.length / columns);
    return {
      CENTER_Y: ((BOX_SIZE + SPACING_Y) * rowsCount - BOX_SIZE) / 2,
    };
  }, [initialOrder.length]);

  const boxData = useRef(
    initialOrder.reduce((acu, id, i) => {
      const row = Math.floor(i / columns);
      const col = i % columns;
      acu[id] = {
        x: useSharedValue(col * (BOX_SIZE + SPACING_X)),
        y: useSharedValue(row * (BOX_SIZE + SPACING_Y)),
        scale: useSharedValue(1),
        zIndex: useSharedValue(0),
        rotation: useSharedValue(0),
      };
      return acu;
    }, {})
  ).current;

  const shuffleGrid = (newOrder: Order, withState: boolean) => {
    const config = {
      duration: SHUFFLE_DURATION,
      easing: Easing.elastic(0.75),
    };
    newOrder.forEach((boxId, index) => {
      const row = Math.floor(index / columns);
      const col = index % columns;
      const targetX = col * (BOX_SIZE + SPACING_X);
      const targetY = row * (BOX_SIZE + SPACING_Y);

      boxData[boxId].x.value = withTiming(targetX, config);
      boxData[boxId].y.value = withTiming(targetY, config, (finished) => {
        if (finished && index === newOrder.length - 1 && withState) {
          runOnJS(setShuffled)(true);
        }
      });
    });
  };

  useEffect(() => {
    shuffled &&
      setTimeout(() => {
        onBoxPress(order.current[0]);
      }, SHUFFLE_DURATION);
  }, [shuffled]);

  const enlargeFinalBox = (boxId: number) => {
    boxData[boxId].scale.value = withTiming(
      MAX_SCALE,
      {
        duration: DURATION,
        easing: Easing.quad,
      },
      (finished) => {
        if (finished) {
          runOnJS(setSelectedBox)(boxId);
          runOnJS(setGameState)(GAME_STATE.PLAYED);
        }
      }
    );
    boxData[boxId].zIndex.value = 300;
  };

  const wobbleFinalBox = (boxId: number) => {
    boxData[boxId].rotation.value = withDelay(
      100,
      withSequence(
        withTiming(-ANGLE, {duration: TIME / 2, easing: EASING}),
        withRepeat(
          withTiming(ANGLE, {
            duration: TIME,
            easing: EASING,
          }),
          -1,
          true
        ),
        withTiming(0, {duration: TIME / 2, easing: EASING})
      )
    );
  };

  const collapseRows = (finalOrder: Order, selectedId: number) => {
    finalOrder.forEach((boxId, i) => {
      const y = (BOX_SIZE + SPACING_Y) * Math.floor(i / 3);
      const z = (i + 1) % columns === 0 ? 10 : 0;
      boxData[boxId].x.value = withTiming(CENTER_X, {duration: DURATION});
      boxData[boxId].y.value = withTiming(y, {duration: DURATION});
      boxData[boxId].zIndex.value = selectedId === boxId ? 200 : z;
    });
  };

  const collapseColumns = (finalOrder: Order, selectedId: number) => {
    finalOrder.forEach((boxId, i) => {
      const z = i === 5 ? i + 15 : i;
      boxData[boxId].x.value = withTiming(CENTER_X, {duration: DURATION});
      boxData[boxId].y.value = withTiming(
        CENTER_Y,
        {duration: DURATION},
        (finished) => {
          if (finished && boxId === selectedId) {
            runOnJS(wobbleFinalBox)(selectedId);
          }
        }
      );
      boxData[boxId].zIndex.value = boxId === selectedId ? 200 : z;
    });
  };

  const onPressDone = useCallback(() => {
    navigation.pop();
    if (canPlayMore) {
      navigation.navigate(
        PrivateRoutes.DASHBOARD.TRANSACTIONS_GAME,
        route.params
      );
    }
  }, [canPlayMore, navigation, route.params]);

  const onExecutePrize = async () => {
    return await API.API_Calls.TransactionsGame.playPrizeGame({prizeId});
  };

  const onExecuteCashback = async () => {
    return await API.API_Calls.TransactionsGame.playCashbackGame({
      eligibleTransactionGameId: item.id,
    });
  };

  const onExecuteGame = async (boxId: number) => {
    const startTime = Date.now();

    const handleResponse = (won: number) => {
      const elapsed = Date.now() - startTime;
      const remainingTime = DURATION * 4 - elapsed;
      setTimeout(
        () => {
          cancelAnimation(boxData[boxId].rotation);
          boxData[boxId].rotation.value = 0;
          const foundRewardIndex = percentages.findIndex((val) => val == won);
          const foundBoxId = foundRewardIndex + 1;
          foundBoxId && enlargeFinalBox(foundBoxId);
        },
        Math.max(0, remainingTime)
      );
    };
    try {
      const executor = {
        [GAME_TYPE.CASHBACK]: onExecuteCashback,
        [GAME_TYPE.PRIZE]: onExecutePrize,
      };
      const response = await executor[gameType]();
      if (response.withError === true) {
        throw response;
      }
      const {
        attemptDetails,
        remainingCount,
        amountWon = 0,
        rewardAmount = 0,
        transferType,
      } = response.body || {};
      if (gameType === GAME_TYPE.CASHBACK) {
        setResult({
          rewardWon: rewardAmount,
          remainingCount,
          rewardBoxValue: attemptDetails?.rewardValueWon,
        });
        handleResponse(attemptDetails?.rewardValueWon);
      } else {
        setResult({
          rewardWon: amountWon,
          transferType,
          rewardBoxValue: amountWon,
        });
        handleResponse(amountWon);
      }
    } catch (e) {
      console.error({onStartGameError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      setTimeout(navigation.goBack, 2000);
    }
  };

  const handleShuffle = useCallback(() => {
    order.current = shuffle(order.current);
    shuffleGrid(order.current, false);
    setTimeout(() => {
      order.current = shuffle(order.current);
      shuffleGrid(order.current, true);
    }, SHUFFLE_DURATION + 300);
  }, []);

  useEffect(() => {
    if (gameType === GAME_TYPE.CASHBACK) {
      const timer = setTimeout(() => {
        handleShuffle();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  const onBoxPress = useCallback((boxId: number) => {
    onExecuteGame(boxId);
    collapseRows(order.current, boxId);
    setTimeout(() => {
      collapseColumns(order.current, boxId);
    }, DURATION + 200);
  }, []);

  const onStartGame = useCallback(() => {
    if (gameState === GAME_STATE.READY) {
      setGameState(GAME_STATE.PLAYING);
    }
  }, [gameState]);

  const {leftIcon, rightIcon} = useMemo(() => {
    return {
      leftIcon:
        gameState !== GAME_STATE.PLAYING
          ? {
              icon: 'ArrowLeft',
              action: navigation.goBack,
            }
          : undefined,
      rightIcon: [
        {
          icon: 'InfoBlank',
          action: () => modalRef.current?.open?.('top'),
        },
      ],
    };
  }, [gameState, navigation.goBack]);

  return {
    gameState,
    onStartGame,
    setGameState,
    modalRef,
    order: initialOrder,
    leftIcon,
    rightIcon,
    onBoxPress,
    handleShuffle,
    selectedBox,
    boxData,
    isShareSheet,
    setIsShareSheet,
    onPressDone,
    result,
  };
};
