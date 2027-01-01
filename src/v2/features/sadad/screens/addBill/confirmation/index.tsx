import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import ConfirmSheet from 'src/v2/components/templates/sheets/confirmSheet';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

import Details from './components/details';
import {useAddBillConfirmationController} from './useController';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadAddBillConfirmation'
>;

const SadadAddBillConfirmation: React.FC<Props> = () => {
  const {onConfirm, loading, modalRef, onPayNow, onPayLater} =
    useAddBillConfirmationController();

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
          loading,
          disabled: loading,
        },
      }}>
      <Details />
      <ConfirmSheet
        ref={modalRef}
        onConfirm={onPayNow}
        onCancel={onPayLater}
        titleLabel={{key: 'neoC&P.BillAl.Title1'}}
        descriptionLabel={{key: 'neoC&P.BillAl.Description1'}}
        cancelButtonLabel={{key: 'PayLater.Button'}}
        confirmButtonLabel={{key: 'PayNow.Button'}}
        iconName="AlertSquare"
      />
    </ScreenWithScroll>
  );
};

export default SadadAddBillConfirmation;
