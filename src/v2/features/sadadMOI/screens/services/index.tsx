import React, {useCallback} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {MOIStackParamList} from 'src/v2/features/sadadMOI/routes/types';
import {useMOIServicesController} from 'src/v2/features/sadadMOI/screens/services/useController';
import CellView, {ICellViewProps} from 'src/v2/components/molecules/cellView';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';

type Props = NativeStackScreenProps<MOIStackParamList, 'SadadMOIServices'>;

const SadadMOIServices: React.FC<Props> = () => {
  const {fetchData, loading, setSearch, onGetFields} =
    useMOIServicesController();

  const renderItem = useCallback(
    (item: ICellViewProps) => <CellView {...item} analyticsLabel={item.id} onPress={onGetFields} />,
    [onGetFields]
  );

  return (
    <ScreenWithListView<ICellViewProps>
      refreshable={false}
      screenLoader={loading}
      searchProps={{
        onSearchChange: setSearch,
        placeholderKey: 'SearchFor.Placeholder',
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

export default SadadMOIServices;
