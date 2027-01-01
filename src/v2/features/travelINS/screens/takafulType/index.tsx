import React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import useTakafulTypesController from './useController';
import { TravelINSStackParamList } from 'src/v2/features/travelINS/routes/types.ts';
import CellView from 'src/v2/components/molecules/cellView';
import View from 'src/v2/components/atoms/view';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import { EntitlementWrapper } from 'src/components/entitlementWrapper';

type Props = NativeStackScreenProps<
  TravelINSStackParamList,
  'AlrajhiTakafulTypes'
>;

const AlrajhiTakafulTypes: React.FC<Props> = () => {
  const { data } = useTakafulTypesController();
  const viewStyle = useStyle(styles);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: { key: 'neopC&P.Takaful.Header' },
        subTitleLabel: { key: 'neopC&P.Takaful.Description1' },
        closeIndicator: 'POP',
      }}
    >
      <View style={viewStyle.options}>
        {data.map((config) => (
          <EntitlementWrapper pageKey={config.pageKey} key={config.pageKey}>
            <CellView {...config.item} type={'bordered-primary'} />
          </EntitlementWrapper>
        ))}
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(AlrajhiTakafulTypes);
