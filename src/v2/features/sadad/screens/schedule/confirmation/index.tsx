import React from 'react';

import {useController} from './useController';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {ScheduleCard} from 'src/v2/features/sadad/components/scheduleCard';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadBillScheduleConfirmation'
>;

const SadadBillScheduleConfirmation: React.FC<Props> = () => {
  const {
    onConfirm,
    submitting,
    billData,
    frequencyInfo,
    maximumAmount,
    allowPartialPayment,
  } = useController();

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neoC&P.AAmCC.Title1'},
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'General.Confirm'},
          onPress: onConfirm,
          loading: submitting,
          disabled: submitting,
        },
      }}>
      <CardDetails
        header={{label: {key: 'neoC&P.BillSum.Section1'}}}
        data={billData}
        cellType={CellType.KEY_VAL_CELL_VIEW}
      />
      <PageSpace />
      <ScheduleCard
        withMaxField
        amount={String(maximumAmount)}
        frequencyInfo={frequencyInfo}
        allowPartialPayment={allowPartialPayment}
      />
    </ScreenWithScroll>
  );
};

export default SadadBillScheduleConfirmation;
