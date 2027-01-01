//@flow
import {useMemo} from 'react';
import {useTranslation} from 'react-i18next';

import {GAME_TYPE} from 'src/features/transactionsGame/util/constants';
import {Util} from 'src/util';
import type {GameType} from 'src/features/transactionsGame/util/types';

import type {GameResult} from './useController';

type Props = {
  result: GameResult,
  gameType: GameType,
  prizeGameMPValue?: number,
};

//$FlowFixMe
export const useContent = (props: Props) => {
  const {t} = useTranslation();

  const {result, gameType, prizeGameMPValue} = props;
  const {rewardWon, transferType} = result || {};
  const canPlayMore = (result?.remainingCount ?? 0) > 0;

  const config = useMemo(() => {
    return {
      [GAME_TYPE.PRIZE]: {
        header: t('neoCards.GameD.Header'),
        title1: t('neoCards.GameBounsN.Label1'),
        title2: t('neoCards.GameBounsN.Label2'),
        winText: t('neoCards.GameDG.Des1'),
        box: 'CashbackBox',
      },
      [GAME_TYPE.CASHBACK]: {
        header: t('neoCards.ProgressD.Header'),
        title1: t('neoCards.GameD.Label1'),
        title2: t('neoCards.GameD.Label2'),
        winText: t('neoCards.GameD.Des2'),
        box: 'CashbackBox',
      },
    }[gameType];
  }, [gameType, t]);

  return useMemo(() => {
    const data = {...config};
    if (canPlayMore) {
      data.winText1 = t('Cards.GameMCash.Des1');
      data.winText2 = t('Cards.GameMCash.Des2');
      data.buttonLabel = t('PlayAgain1.Button');
    } else {
      data.buttonLabel = t('Done.Button');
      if (rewardWon > 0) {
        data.winText1 = `${t(config.winText)} ${Util.Functions.AbbreviateNumber(rewardWon)} ${t('general.sar')}`;
        if (transferType === 'MANUAL') {
          data.winText2 = t('neoCards.GameDG.Des2');
        }
      } else {
        if (gameType === GAME_TYPE.CASHBACK) {
          data.winText1 = t('Card.BounesLess.Des1');
          data.winText2 = t('Card.BounesLess.Des2');
        } else {
          data.winText1 = t('neoCards.GameMokafaa.Description1');
          data.winText2 = t('neoCards.GameMokafaa.Description2', {
            value: Util.Functions.AbbreviateNumber(prizeGameMPValue),
          });
        }
      }
    }
    return data;
  }, [
    canPlayMore,
    config,
    gameType,
    prizeGameMPValue,
    rewardWon,
    t,
    transferType,
  ]);
};
