import React from 'react';

import {NativeStackScreenProps} from '@react-navigation/native-stack';

import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import {HOIBillsStackParamList} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {useHOIBillsSuccessController} from './useController';

type Props = NativeStackScreenProps<
  HOIBillsStackParamList,
  typeof PrivateRoutes.HOI_BILLS.SUCCESS
>;

const HOIBillsSuccess: React.FC<Props> = () => {
  const {onNavigateDashboard} = useHOIBillsSuccessController();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={{key: 'IntBills.BillSub.SuccessMsg'}}
      primaryButton={{
        label: {key: 'Done.Button'},
        onPress: onNavigateDashboard,
      }}
    />
  );
};

export default HOIBillsSuccess;
