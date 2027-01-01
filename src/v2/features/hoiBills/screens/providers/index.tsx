import React, {useCallback} from 'react';

import {NativeStackScreenProps} from '@react-navigation/native-stack';

import CellView, {ICellViewProps} from 'src/v2/components/molecules/cellView';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {HOIBillsStackParamList} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {useHOIBillsProvidersController} from './useController';

type Props = NativeStackScreenProps<
  HOIBillsStackParamList,
  typeof PrivateRoutes.HOI_BILLS.PROVIDERS
>;

const HOIBillsProviders: React.FC<Props> = () => {
  const {fetchData, onItemPress} = useHOIBillsProvidersController();

  const renderItem = useCallback(
    (item: ICellViewProps) => {
      return <CellView {...item} analyticsLabel={item.id} onPress={onItemPress} />;
    },
    [onItemPress]
  );

  return (
    <ScreenWithListView<ICellViewProps>
      headerProps={{
        headerLabel: {key: 'neoC&P.ServicePro.Title1'},
        subTitleLabel: {key: 'neoC&P.ServicePro.Des'},
        closeIndicator: 'BOTH',
      }}
      fetchData={fetchData}
      renderItem={renderItem}
    />
  );
};

export default HOIBillsProviders;
