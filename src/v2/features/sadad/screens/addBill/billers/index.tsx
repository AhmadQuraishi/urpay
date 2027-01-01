import React, {useCallback} from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {useAddBillFormController} from './useController';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import CellView, {ICellViewProps} from 'src/v2/components/molecules/cellView';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadAddBillBillers'
>;

const SadadAddBillBillers: React.FC<Props> = () => {
  const {setSearch, fetchData, onItemPress} = useAddBillFormController();

  const renderItem = useCallback(
    (item: ICellViewProps) => {
      return <CellView {...item} analyticsLabel={item.id} onPress={onItemPress} />;
    },
    [onItemPress]
  );

  return (
    <ScreenWithListView<ICellViewProps>
      fetchData={fetchData}
      renderItem={renderItem}
      searchProps={{
        placeholderKey: 'SearchFor.Placeholder',
        onSearchChange: setSearch,
      }}
      headerProps={{
        headerLabel: {key: 'neoC&P.ServicePro.Title1'},
        subTitleLabel: {key: 'neoC&P.ServicePro.Des'},
        closeIndicator: 'BOTH',
      }}
    />
  );
};

export default SadadAddBillBillers;
