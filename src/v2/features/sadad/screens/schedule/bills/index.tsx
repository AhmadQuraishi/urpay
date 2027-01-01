import React from 'react';

import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';

import {useScheduleBillsController} from './useController';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadBillScheduleBills'
>;

const SadadBillScheduleBills: React.FC<Props> = () => {
  const {data, loading, onPressBill, setSearch} = useScheduleBillsController();

  return (
    <ScreenWithScroll
      screenLoader={!!data.length && loading}
      refreshable={false}
      isRefresh={false}
      searchProps={{
        placeholderKey: 'SearchFor.Placeholder',
        onSearchChange: setSearch,
      }}
      headerProps={{
        headerLabel: {key: 'neoC&P.SchedB.Title1'},
        subTitleLabel: {key: 'neoC&P.SchedB.Des'},
        closeIndicator: 'BOTH',
      }}>
      <CardDetails
        skeleton={!data.length && loading}
        header={{label: {key: 'neoC&P.PaymentsMain.Section1'}}}
        cellType={CellType.CELL_VIEW}
        data={data}
        onItemPress={onPressBill}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(SadadBillScheduleBills);
