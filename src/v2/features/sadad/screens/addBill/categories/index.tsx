import React, {useCallback} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useBillCategoriesController} from './useController';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';
import CellView, {ICellViewProps} from 'src/v2/components/molecules/cellView';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadAddBillCategories'
>;

const SadadAddBillCategories: React.FC<Props> = () => {
  const {setSearch, fetchData, loading, onPressService} =
    useBillCategoriesController();

  const renderItem = useCallback(
    (item: ICellViewProps) => <CellView {...item} analyticsLabel={item.id} onPress={onPressService} />,
    [onPressService]
  );

  return (
    <ScreenWithListView<ICellViewProps>
      refreshable={false}
      screenLoader={loading}
      searchProps={{
        placeholderKey: 'SearchFor.Placeholder',
        onSearchChange: setSearch,
      }}
      headerProps={{
        headerLabel: {key: 'neoC&P.GVServices.Title1'},
        subTitleLabel: {key: 'neoC&P.GVServices.Des1'},
        closeIndicator: 'BOTH',
      }}
      fetchData={fetchData}
      renderItem={renderItem}
    />
  );
};

export default SadadAddBillCategories;
