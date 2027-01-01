import React from 'react';
import {useTranslation} from 'react-i18next';
import {ListView_FlatListItemTransactional} from 'src/components/listView.FlatListItemTransactional';
import {Util} from 'urpay/utils';

export const TransactionItem = ({item, onPress}) => {
  const {t} = useTranslation();
  let showData = Util.Functions.GetTransactionListData(item);
  if (item.status === 'Initiated') {
    showData = Util.Functions.getCashbackDetails(item);
  }

  return (
    <ListView_FlatListItemTransactional
      id={showData.id}
      iconType={showData.logoType}
      onPress={onPress}
      leftIcon={showData.icon?.icon}
      iconSettings={{
        bg: showData.icon?.bg,
        iconColor: showData.icon?.color,
        size: showData.icon?.size,
        full: showData.icon?.full,
        preferMySizeValue: false,
      }}
      firstRow={{
        leftValue: showData.title,
        rightValue: {
          val: showData.amount,
          currency:
            showData.currency === 'SAR' ? t('general.sar') : showData.currency,
        },
      }}
      secRow={{
        leftValue: `${showData.subTitle}`,
        rightValue: showData.dateTime,
      }}
      transactionType={showData.type}
    />
  );
};
