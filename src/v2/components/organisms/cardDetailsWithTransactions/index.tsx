import React from 'react';
import CardDetails from '../cardDetails';
import useController from './controller';
import {CardDetailsWithTransactionsProps} from './types';

const CardDetailsWithTransactions: React.FC<
  CardDetailsWithTransactionsProps
> = ({limit = 3, offset = 0, headerProps, navigationConfig = {}}) => {
  const {transactions, loading, onHeaderPress, onItemPress, emptyViewProps} =
    useController({
      walletNum:  navigationConfig?.params?.walletNum,
      limit,
      offset,
      navigationConfig,
    });

  return (
    <CardDetails
      data={transactions || []}
      header={{
        label: headerProps?.label || {key: 'cards.transactions'},
        onPress: headerProps?.onPress || onHeaderPress,
      }}
      skeleton={loading}
      onItemPress={onItemPress}
      emptyViewProps={emptyViewProps}
    />
  );
};

export default React.memo(CardDetailsWithTransactions);
