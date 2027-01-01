import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

import {useScheduleTransactions} from './useController';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import CardDetails from 'src/v2/components/organisms/cardDetails';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadScheduleTransactions'
>;

const SadadScheduleTransactions: React.FC<Props> = () => {
  const {transactionsData} = useScheduleTransactions();

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neoC&P.TransTT.Title1'},
        subTitleLabel: {key: 'neoC&P.TransTT.Des1'},
        closeIndicator: 'BOTH',
      }}>
      <CardDetails
        skeleton={transactionsData.loading}
        cellType={CellType.CELL_VIEW}
        data={transactionsData.data}
      />
    </ScreenWithScroll>
  );
};

export default SadadScheduleTransactions;
