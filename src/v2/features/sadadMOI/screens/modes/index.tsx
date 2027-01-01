import React, {useCallback} from 'react';

import CellView, {ICellViewProps} from 'src/v2/components/molecules/cellView';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import {useMOIModesController} from 'src/v2/features/sadadMOI/screens/modes/useController';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';

const SadadMOIModes: React.FC = () => {
  const {loading, fetchData} = useMOIModesController();

  const renderItem = useCallback(
    (item: ICellViewProps) => <CellView {...item} />,
    []
  );

  return (
    <ScreenWithListView<ICellViewProps>
      screenLoader={loading}
      withoutBackground
      headerProps={{
        headerLabel: {key: 'neoC&P.GVSMain.Title1'},
        subTitleLabel: {key: 'neoC&P.GVSMain.Des1'},
        closeIndicator: 'BOTH',
      }}
      itemSeparatorView={<PageSpace />}
      fetchData={fetchData}
      renderItem={renderItem}
    />
  );
};

export default SadadMOIModes;
