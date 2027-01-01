import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import BillCard from 'src/v2/features/sadad/components/billCard';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';
import AmountDetails from 'src/v2/features/sadad/screens/confirmation/components/amount';
import {useSadadConfirmation} from 'src/v2/features/sadad/screens/confirmation/useController';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadPayBillConfirmation'
>;

const SadadPayBillConfirmation: React.FC<Props> = (props) => {
  const {subtotal, total, data, onConfirm, loading, bill, provider, modalRef} =
    useSadadConfirmation();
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
      <AmountDetails subtotal={subtotal} total={total} />
      <PageSpace />
      {data.length === 1 ? (
        <BillCard
          bill={bill}
          header={{label: {key: 'neoC&P.AAmCC.Section2'}}}
        />
      ) : (
        <CardDetails
          data={data}
          skeleton={loading}
          header={{label: {key: 'neoC&P.AAmCC.Section2'}}}
          tailIcon={{
            name: 'EditPenII',
            type: BUTTON_TYPES.TERTIARY_DEFAULT,
            onPress: props.navigation.goBack,
          }}
        />
      )}
      <InsufficientBalanceModal ref={modalRef} />
    </ScreenWithScroll>
  );
};

export default SadadPayBillConfirmation;
