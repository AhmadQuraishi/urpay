import React from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import Icon from 'src/v2/components/atoms/media/icon';
import styles from './styles';
import Text from 'src/v2/components/atoms/text';

const InfoLabel = () => {
  const viewStyle = useStyle(styles);
  return (
    <View style={viewStyle.textContainer}>
      <Icon
        name="squareWarning_revamp"
        height={12}
        width={12}
        fill={viewStyle.iconStyle}
        style={viewStyle.icon}
      />
      <Text
        label={{key: 'neopWalletVas.HoldCash.Hint'}}
        textSize="XXS"
        weight="light"
        align="start"
        color={viewStyle.iconStyle}
        numberOfLines={2}
      />
    </View>
  );
};

export default React.memo(InfoLabel);
