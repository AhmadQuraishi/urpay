import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

import {useScheduleDashboardController} from './useController';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import CardDetails from 'src/v2/components/organisms/cardDetails';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadBillScheduleDashboard'
>;

const SadadBillScheduleDashboard: React.FC<Props> = () => {
  const {
    loading,
    tabs,
    data,
    setSearch,
    onSetTab,
    onScheduleBill,
    onPressBill,
  } = useScheduleDashboardController();

  return (
    <ScreenWithScroll
      filterProps={{
        chipsList: tabs,
        onPress: onSetTab,
      }}
      screenLoader={!!data?.length && loading}
      searchProps={{
        placeholderKey: 'SearchFor.Placeholder',
        onSearchChange: setSearch,
      }}
      headerProps={{
        headerLabel: {key: 'neoC&P.SchedP.Title1'},
        subTitleLabel: {key: 'neoC&P.SchedP.Des1'},
        closeIndicator: 'POP',
        rightActions: [{iconName: 'PlusII', onPress: onScheduleBill}],
      }}>
      <CardDetails
        skeleton={loading}
        header={{label: {key: 'neoC&P.PaymentsMain.Section1'}}}
        cellType={CellType.CELL_VIEW}
        data={data}
        onItemPress={onPressBill}
        emptyViewProps={{
          iconName: 'InvoiceInfo',
          titleKey: {key: 'neoC&P.SchedP.Title2'},
          subTitleKey: {key: 'neoC&P.SchedP.Des2'},
          cta: {
            iconName: 'InvoiceV2',
            label: {key: 'Schedule.Button'},
            onPress: onScheduleBill,
          },
        }}
      />
    </ScreenWithScroll>
  );
};

export default SadadBillScheduleDashboard;
