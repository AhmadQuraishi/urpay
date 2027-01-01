import React, {useCallback} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {MOIStackParamList} from 'src/v2/features/sadadMOI/routes/types';

import {useMOICategoriesController} from './useController';
import CellView, {ICellViewProps} from 'src/v2/components/molecules/cellView';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';

type Props = NativeStackScreenProps<MOIStackParamList, 'SadadMOICategories'>;

const SadadMOICategories: React.FC<Props> = () => {
  const {setSearch, loading, fetchData, onGetServices} =
    useMOICategoriesController();

  const renderItem = useCallback(
    (item: ICellViewProps) => <CellView {...item} analyticsLabel={item.id} onPress={onGetServices} />,
    [onGetServices]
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
        headerLabel: {key: 'neoC&P.GVCategory.Title1'},
        subTitleLabel: {key: 'neoC&P.GVCategory.Des1'},
        closeIndicator: 'BOTH',
      }}
      fetchData={fetchData}
      renderItem={renderItem}
    />
  );
};

export default SadadMOICategories;
