//@flow
import type {GameType} from 'src/features/transactionsGame/util/types';

import {STATE} from './constants';

export type State = $Values<typeof STATE>;

export type Props = {
  percentages: number[],
  box: number,
  isLastBox: boolean,
  gameType: GameType,
  selectedBox?: number,
  data: {
    x: any,
    y: any,
    zIndex: any,
    scale: any,
    rotation: any,
  },
};
