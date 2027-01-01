import {useStyle} from 'src/Theme/useStyle';
import {CheckValidation} from 'src/v2/features/dashboard/components/checkValidation';
import React from 'react';
import {ISectionProps} from '../../../interface/section.interface';
import styles from './style';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import CardDetailsWithTransactions from 'src/v2/components/organisms/cardDetailsWithTransactions';
import {View} from 'react-native';

const TransactionsSection: React.FC<ISectionProps> = ({isRefresh, name}) => {
  const style = useStyle(styles);
  const useWallet = useSelector(getUserWallets)[0];

  return (
    <CheckValidation>
      <View style={style.headerStyle}>
        <CardDetailsWithTransactions
          navigationConfig={{
            header: {
              title: {key: 'neopCards.TransTT.Title1'},
              subtitle: {key: 'neopCards.TransTT.Des1'},
            },
            filters: {
              available: ['TRANSACTION_TYPE', 'DATE', 'AMOUNT', 'CARD'],
            },
          }}
        />
      </View>
    </CheckValidation>
  );
};

export default React.memo(TransactionsSection);
