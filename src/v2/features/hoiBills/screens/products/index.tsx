import React, {useCallback} from 'react';

import {NativeStackScreenProps} from '@react-navigation/native-stack';

import CellView, {ICellViewProps} from 'src/v2/components/molecules/cellView';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {HOIBillsStackParamList} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import {useHOIBillsProductsController} from './useController';

type Props = NativeStackScreenProps<
  HOIBillsStackParamList,
  typeof PrivateRoutes.HOI_BILLS.PRODUCTS
>;

const HOIBillsProducts: React.FC<Props> = () => {
  const {fetchData, onItemPress} = useHOIBillsProductsController();

  const renderItem = useCallback(
    (item: ICellViewProps) => {
      return <CellView {...item} analyticsLabel={item.id} onPress={onItemPress} />;
    },
    [onItemPress]
  );

  return (
    <ScreenWithListView<ICellViewProps>
      headerProps={{
        headerLabel: {key: 'IntBills.Utility.Section'},
        subTitleLabel: {key: 'IntBills.Utility.Description'},
        closeIndicator: 'BOTH',
      }}
      fetchData={fetchData}
      renderItem={renderItem}
    />
  );
};

export default HOIBillsProducts;
