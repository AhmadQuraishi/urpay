import React, {useCallback, useMemo} from 'react';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';
import View from 'src/v2/components/atoms/view';
import CellView from 'src/v2/components/molecules/cellView';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {useStyle} from 'src/Theme/useStyle';
import GameCenterConfig from '../../utils/config';
import useController from './controller';
import styles from './styles';
import Image from 'src/v2/components/atoms/media/image';
import Text from 'src/v2/components/atoms/text';

const MoreAttemptsScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {handleServicePress, fetchData} = useController();
  const imageUrl = GameCenterConfig.getInstance().getImageUrl('moreLivesBanner');

  const renderService = useCallback(
    (item: any, index: number) => (
      <View key={index}>
        <CellView
          id={item?.pageKey || String(index)}
          item={item}
          onPress={() => handleServicePress(item)}
          avatar={{
            iconName: item?.iconName,
            size: 'small',
          }}
          title={{ key: item?.label }}
          type="bordered-primary"
        />
      </View>
    ),
    [handleServicePress],
  );

  const headerView = useMemo(
    () => (
      <View>
        {imageUrl && <Image name={imageUrl} style={viewStyle.bannerImage} />}
        <PageSpace size={24} />
        <Text
          label={{key: 'AdhaEid.Quest.Description2'}}
          textSize="S"
          weight="bold"
          color={viewStyle.content_paragraph}
        />
        <PageSpace />
      </View>
    ),
    [imageUrl, viewStyle.bannerImage, viewStyle.content_paragraph],
  );

  return (
    <ScreenWithListView
      headerProps={{
        headerLabel: {key: 'Eidiya.Quest.Header'},
        closeIndicator: 'POP',
      }}
      fetchData={fetchData}
      renderItem={renderService}
      headerView={headerView}
      withoutBackground={true}
    />
  );
};

export default React.memo(MoreAttemptsScreen);
