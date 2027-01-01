//@flow
import {PrizeGameType} from 'src/features/transactionsGame/api/types';

export type Props = {
  baseThreshold: number,
  index: number,
  tab: 0 | 1,
  item: PrizeGameType,
};
