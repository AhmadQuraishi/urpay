import React from 'react';
import {View, StyleProp, ViewStyle} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/v2/components/atoms/text';
import {useStyle} from 'src/Theme/useStyle';
import {styles as createStyles} from './styles';
import Icon from 'src/v2/components/atoms/media/icon';

export interface ICashbackTagProps {
  eligible?: boolean;
  style?: StyleProp<ViewStyle>;
}

const CashbackTag: React.FC<ICashbackTagProps> = ({style, eligible}) => {
  const {AppStylesV2} = useTheme();
  const styleSheet = useStyle(createStyles);

  if (!eligible) {
    return null;
  }

  return (
    <View style={[styleSheet.container, style]}>
      <View style={styleSheet.content} pointerEvents="box-none">
        <Icon name="cashbackBg" style={styleSheet.backgroundImage} width={120}/>
        <Icon
          name="gift"
          width={14}
          height={14}
          fill={AppStylesV2.content_inverted}
        />
        <Text
          textSize="XXS"
          weight="regular"
          color={AppStylesV2.content_inverted}
          label={{key: 'Cashback.Status'}}
        />
      </View>
    </View>
  );
};

export default React.memo(CashbackTag);
