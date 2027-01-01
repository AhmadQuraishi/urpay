import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList.js';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {ParamListBase} from '@react-navigation/native';
import {
  TransactionHistoryRequest,
  CellViewRenderData,
} from 'src/v2/features/transactions/apis/transactions.types';
import {FilterType} from './constants';

export interface TransactionsListParams {
  header?: {
    title?: string | {key: string};
    subtitle?: string | {key: string};
    showResetAction?: boolean;
  };

  filters?: {
    available?: FilterType[];
    disabled?: FilterType[];
  };

  params?: Partial<TransactionHistoryRequest>;

  hideBanner?: boolean;
  hideAccountStatement?: boolean;

  action?: {
    label: string | {key: string};
    onSubmit: (result: {
      selectedTransaction?: any;
    }) => void | Promise<void>;
  };
}

export type TransactionFilters = Pick<
  TransactionHistoryRequest,
  'dateFrom' | 'dateTo' | 'amountFrom' | 'amountTo' | 'cardProduct' | 'transactionCategory'
> & {
  beneficiaryId?: string;
  beneficiaryFilterType?: string;
};


export interface TransactionsListStrategy {
  name: string;
  shouldShowRadioButtons: () => boolean;
  shouldShowFooterAction: () => boolean;
  shouldEnableSelection: () => boolean;
  onItemPress: (item: CellViewRenderData) => void;
  onActionPress?: () => void | Promise<void>;
  isActionDisabled?: () => boolean;
}

export interface TransactionsStackParamList extends ParamListBase {
  [PRV_Routes.DASHBOARD.AllTransactionList]: TransactionsListParams | undefined;
  [PRV_Routes.TRANSACTIONS.TRANSACTIONS_DETAILS]: {
    referenceId: string;
    walletNumber: string;
    txnType: string;
  };
}

export type Navigation = NativeStackNavigationProp<TransactionsStackParamList>;
