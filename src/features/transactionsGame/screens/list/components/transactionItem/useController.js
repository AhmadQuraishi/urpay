//@flow
import { useCallback, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/core';

import API from 'src/api';
import { GAME_TYPE } from 'src/features/transactionsGame/util/constants';
import { SetToast } from 'src/redux/redux.actions';
import { useTheme } from 'src/Theme/useTheme';

import type { TransactionItemProps } from './types';
import { Util } from 'src/util';
import { navigateSingleInstance } from 'src/features/transactionsGame/util/functions';

//$FlowFixMe
export const useController = (props: TransactionItemProps) => {
  const [loading, setLoading] = useState(false);
  const isPlayingRef = useRef(false);

  const { AppStylesV2 } = useTheme();

  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  const { item } = props;

  const isPending = item.status === 'PENDING' || item.status === 'IN_PROGRESS';

  const config = useMemo(() => {
    if (isPending) {
      return {
        subTitle: t('neoCards.ProgressD.Hint2', {
          value: Util.Functions.GetRemainingDuration(item.rewardExpiryDatetime),
        }),
        colors: {
          subTitle: AppStylesV2.secondary_yellow,
        },
      };
    }
    if (item.status === 'EXPIRED') {
      return {
        title: t('Expired.Status'),
        icon: 'WarningTriangleV1',
        subTitle: t('Cards.Pchash.Hint1', { value: 0 }),
        colors: {
          bg: AppStylesV2.background_light_negative,
          content: AppStylesV2.content_negative,
          subTitle: AppStylesV2.content_paragraph,
        },
      };
    }
    if (item.status === 'CLAIMED' || item.status === 'COMPLETED') {
      return {
        icon: 'checkedLogo',
        title: t('Claimed.Status'),
        subTitle: t('Cards.Pchash.Hint1', {value: item.totalRewardValue || 0}),
        colors: {
          bg: AppStylesV2.background_light_positive,
          content: AppStylesV2.content_positive,
          subTitle: AppStylesV2.content_positive,
        },
      };
    }
    return {};
  }, [isPending, item, t, AppStylesV2]);

  const onPlayGame = useCallback(async () => {
    if (isPlayingRef.current) {
      return;
    }
    isPlayingRef.current = true;
    try {
      setLoading(true);
      const response =
        await API.API_Calls.TransactionsGame.getGameCashbackOptions({
          gameId: item.id,
        });
      if (response.withError === true) {
        throw response;
      }
      navigateSingleInstance(navigation, {
        item,
        percentages: response.body?.cashBackPercentages || [],
        gameType: GAME_TYPE.CASHBACK,
      });
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      console.error({ onPlayGameError: e, message: e.message });
    } finally {
      isPlayingRef.current = false;
      setLoading(false);
    }
  }, [dispatch, item, navigation]);

  return {
    isPending,
    loading,
    config,
    onPlayGame,
  };
};
