//@flow
import {useEffect, useState} from 'react';

import {listenToObTransactionTypeConfig} from 'src/database/firestore/managers/Configuration';

const DEFAULT_VALUE = 100;
export const useTransactionsGameConfig = () => {
  const [prizeGameMPValue, setPrizeGameMPValue] =
    useState<number>(DEFAULT_VALUE);

  useEffect(() => {
    return listenToObTransactionTypeConfig((data) => {
      setPrizeGameMPValue(Number(data?.prize_game_mp_value || DEFAULT_VALUE));
    });
  }, []);

  return {prizeGameMPValue};
};
