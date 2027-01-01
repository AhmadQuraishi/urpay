import {
  TransactionsListStrategy,
  TransactionsListParams,
} from '../types';
import {CellViewRenderData} from '../../../apis/transactions.types';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';

/**
 * Standard list strategy - normal transaction list behavior
 * Items navigate to transaction details on press
 */
export class StandardListStrategy implements TransactionsListStrategy {
  name = 'standard_list';

  constructor(
    private navigation: any,
    private walletId: string
  ) {}

  shouldShowRadioButtons = () => false;
  shouldShowFooterAction = () => false;
  shouldEnableSelection = () => false;

  onItemPress = (item: CellViewRenderData) => {
    this.navigation.navigate(PRV_Routes.TRANSACTIONS.TRANSACTIONS_DETAILS, {
      referenceId: item.id,
      walletId: this.walletId,
      txnType: item.transactionRequestType || '',
      cashbackReward: item.cashbackReward,
    });
  };
}

/**
 * Selection strategy - selection mode behavior
 * Shows radio buttons, allows transaction selection, shows footer action
 */
export class SelectionStrategy implements TransactionsListStrategy {
  name = 'selection';

  constructor(
    private params: TransactionsListParams,
    private selectedTransactionId: string | null,
    private setSelectedTransactionId: (id: string | null) => void,
    private transactions: CellViewRenderData[]
  ) {}

  shouldShowRadioButtons = () => true;
  shouldShowFooterAction = () => !!this.params.action;
  shouldEnableSelection = () => true;

  onItemPress = (item: CellViewRenderData) => {
    this.setSelectedTransactionId(
      this.selectedTransactionId === item.id ? null : item.id
    );
  };

  onActionPress = async () => {
    if (!this.params.action?.onSubmit) return;

    const selectedTransaction = this.transactions.find(
      t => t.id === this.selectedTransactionId
    );

    await this.params.action.onSubmit({
      selectedTransaction: selectedTransaction?.data,
    });

  };

  isActionDisabled = (): boolean => {
    return !this.selectedTransactionId;
  };
}

/**
 * Factory function to create the appropriate strategy based on params
 * - If action is provided: SelectionStrategy (selection mode)
 * - Otherwise: StandardListStrategy (normal list mode)
 */
export const createStrategy = (
  params: TransactionsListParams,
  context: {
    navigation: any;
    walletId: string;
    selectedTransactionId: string | null;
    setSelectedTransactionId: (id: string | null) => void;
    transactions: CellViewRenderData[];
  }
): TransactionsListStrategy => {
  // If action exists, use selection mode
  if (params.action) {
    return new SelectionStrategy(
      params,
      context.selectedTransactionId,
      context.setSelectedTransactionId,
      context.transactions
    );
  }

  // Default to standard list mode
  return new StandardListStrategy(
    context.navigation,
    context.walletId
  );
};
