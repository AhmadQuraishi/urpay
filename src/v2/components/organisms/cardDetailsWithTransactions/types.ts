import {TransactionsListParams} from 'src/v2/features/transactions/screens/transactionsList/types';
import {LabelTranslationType} from 'src/v2/components/atoms/text';
import {TransactionHistoryRequest} from 'src/v2/features/transactions/apis/transactions.types';
import {FilterType} from 'src/v2/features/transactions/screens/transactionsList/constants';

export interface TransactionsListNavigationConfig {
  header?: {
    title?: string | {key: string};
    subtitle?: string | {key: string};
    showResetAction?: boolean;
  };

  filters?: {
    available?: FilterType[];
    disabled?: FilterType[];
  };

  hideBanner?: boolean;
  hideAccountStatement?: boolean;

  action?: {
    label: string | {key: string};
    onSubmit: (result: {
      selectedTransaction?: any;
    }) => void | Promise<void>;
  };

  params?: Partial<TransactionHistoryRequest>;
}

export interface CardDetailsWithTransactionsProps {
  limit?: number;
  offset?: number;
  headerProps?: {
    label: LabelTranslationType;
    onPress?: () => void;
  };
  navigationConfig?: TransactionsListNavigationConfig;
}

export function toTransactionsListParams(
  config: TransactionsListNavigationConfig
): TransactionsListParams {
  return {
    header: config.header,
    // If filters are not passed, explicitly set to empty array to indicate no filters
    // This distinguishes from TransactionList which uses default filters when filters is undefined
    filters: config.filters !== undefined 
      ? config.filters 
      : { available: [] },
    hideBanner: config.hideBanner,
    hideAccountStatement: config.hideAccountStatement,
    action: config.action,
    params: config.params,
  };
}
