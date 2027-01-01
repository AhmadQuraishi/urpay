//@flow
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useTheme } from 'src/Theme/useTheme';

import type { Props } from './types';
import { Util } from 'src/util';
import { getPrizeOptions } from 'src/features/transactionsGame/util/functions';
import { useNavigation } from '@react-navigation/native';

//$FlowFixMe
export const useController = (props: Props) => {
  const [loading, setLoading] = useState(false);

  const { AppStylesV2 } = useTheme();

  const { t } = useTranslation();
  const navigation = useNavigation();

  const { item, baseThreshold } = props;

  const title = t('neoCards.Milestone.Hint', {
    value: item.prizeSpendingThreshold / (baseThreshold || 1),
  });

  const isPending = item.status === 'PENDING' || item.status === 'IN_PROGRESS';

  const config = useMemo(() => {
    if (
      isPending &&
      Util.Functions.GetRemainingDuration(item.prizeExpiryDateTime) !== '0m'
    ) {
      return {
        subTitle: t('neoCards.ProgressD.Hint2', {
          value: Util.Functions.GetRemainingDuration(item.prizeExpiryDateTime),
        }),
        colors: {
          subTitle: AppStylesV2.secondary_yellow,
        },
      };
    }
    if (
      isPending &&
      Util.Functions.GetRemainingDuration(item.prizeExpiryDateTime) == '0m'
    ) {
      return {
        title: t('Expired.Status'),
        icon: 'WarningTriangleV1',
        rewardWon: String(item.amountWon ?? 0),
        colors: {
          bg: AppStylesV2.background_light_negative,
          content: AppStylesV2.content_negative,
          subTitle: AppStylesV2.content_paragraph,
        },
      };
    }

    if (item.status === 'EXPIRED') {
      return {
        title: t('Expired.Status'),
        icon: 'WarningTriangleV1',
        rewardWon: String(0),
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
        rewardWon: String(item.amountWon ?? 0),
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
    setLoading(true);
    await getPrizeOptions(navigation, item.id);
    setLoading(false);
  }, [navigation, item.id]);

  return {
    title,
    isPending,
    loading,
    config,
    onPlayGame,
  };
};
