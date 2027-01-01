//@flow
import { useCallback, useMemo, useState } from 'react';
import moment from 'moment';

import type { Props } from './types';
import { getPrizeOptions } from 'src/features/transactionsGame/util/functions';
import { useNavigation } from '@react-navigation/native';

const getMilestones = (progress, threshold) => {
  if (!threshold || threshold < 0) {
    return [];
  }
  const middle = (Math.floor(progress / threshold) + 1) * threshold;
  return [middle - threshold, middle, middle + threshold];
};

//$FlowFixMe
export const useController = (props: Props) => {
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();

  const { info } = props;
  const {
    currentPrizeGameId,
    prizeSpendingThreshold,
    totalSpentAmount,
    status = 'PENDING',
  } = info || {};

  const isPending = status === 'PENDING';

  const config = useMemo(() => {
    return {
      remainingMonthDays: moment().endOf('month').diff(moment(), 'days'),
      milestones: getMilestones(totalSpentAmount, prizeSpendingThreshold),
    };
  }, [prizeSpendingThreshold, totalSpentAmount]);

  const hintKey = useMemo(() => {
    if (config.remainingMonthDays === 0) {
      return isPending ? 'neoCards.Ends.Hint' : 'neoCards.Restart.Hint';
    }
    return isPending ? 'neoCards.ProgressD.Hint1' : 'neoCards.GameT.Hint1';
  }, [config.remainingMonthDays, isPending]);

  const onPlayPrize = useCallback(async () => {
    setLoading(true);
    await getPrizeOptions(navigation, currentPrizeGameId);
    setLoading(false);
  }, [navigation, currentPrizeGameId]);

  return {
    config,
    loading,
    onPlayPrize,
    hintKey,
  };
};
