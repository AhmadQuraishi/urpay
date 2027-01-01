//@flow
import type {TransactionGameType} from 'src/features/transactionsGame/api/types';

export type TransactionItemProps = {
  index: number,
  tab: 0 | 1,
  item: TransactionGameType,
};
