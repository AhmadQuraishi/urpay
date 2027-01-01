import React from 'react';

import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {useTheme} from 'src/Theme/useTheme';
import View from 'src/v2/components/atoms/view';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {HOIBillsStackParamList} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {useHOIBillsConfirmationController} from './useController';

type Props = NativeStackScreenProps<
  HOIBillsStackParamList,
  typeof PrivateRoutes.HOI_BILLS.CONFIRMATION
>;

const HOIBillsConfirmation: React.FC<Props> = () => {
  const {currencyRows, amountRows, billRows, onConfirm} =
    useHOIBillsConfirmationController();

  const {AppStylesV2} = useTheme();

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neoC&P.AAmCC.Title1'},
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'Confirm.Button'},
          onPress: onConfirm,
        },
      }}>
      <View style={{gap: AppStylesV2.page_padding}}>
        <CardDetails
          header={{label: {key: 'IntBills.Confirmation.Section1'}}}
          data={currencyRows}
          cellType={CellType.KEY_VAL_CELL_VIEW}
        />
        <CardDetails
          header={{label: {key: 'IntBills.Confirmation.Section2'}}}
          data={amountRows}
          cellType={CellType.KEY_VAL_CELL_VIEW}
        />
        <CardDetails
          header={{label: {key: 'IntBills.Confirmation.Section3'}}}
          data={billRows}
          cellType={CellType.KEY_VAL_CELL_VIEW}
        />
      </View>
    </ScreenWithScroll>
  );
};

export default HOIBillsConfirmation;
