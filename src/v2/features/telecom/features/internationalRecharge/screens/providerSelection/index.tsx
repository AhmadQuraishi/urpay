import React, {useCallback, useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import CellView from 'src/v2/components/molecules/cellView';
import View from 'src/v2/components/atoms/view';
import styles from './styles';
import useController from './controller';
import {useTheme} from 'src/Theme/useTheme';
import CellSkeletonView from 'src/v2/features/telecom/components/cellSkeletonView';

const ProviderSelectionScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const { headerProps, handleProviderSelect, fetchProviders} =
    useController();

  const renderItem = useCallback(
    (item: any) => {
      return (
        <CellView
          id={item.id}
          analyticsLabel={item.id}
          title={item.title}
          avatar={{
            iconName: item.avatar.iconName,
            backgroundColor: AppStylesV2.background_accent,
            size: 'small',
          }}
          onPress={() => handleProviderSelect(item.id, item)}
          cellViewStyle={viewStyle.itemContainer}
        />
      );
    },
    [viewStyle, handleProviderSelect, AppStylesV2],
  );




  return (
    <ScreenWithListView
      headerProps={headerProps}
      fetchData={fetchProviders}
      renderItem={renderItem}
      withoutBackground={true}
      itemSeparatorView={<View style={viewStyle.itemSeparator} />}
      skeletonView={<CellSkeletonView count={5} />}
    />
  );
};

export default React.memo(ProviderSelectionScreen);

