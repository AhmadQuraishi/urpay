import React, {memo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import styles from './style';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {StyleProp, ViewStyle} from 'react-native';

export type QattaCardProps = {
  icon: string;
  onPress: () => void;
  label: string;
  iconColor?: string;
  textColor?: string;
  cardStyle?: StyleProp<ViewStyle>;
};

export const QattaCard = memo(
  ({icon, onPress, label, iconColor, textColor, cardStyle}: QattaCardProps) => {
    const viewStyle = useStyle(styles);

    return (
      <Card style={[viewStyle.quickActionCard, cardStyle]} onPress={onPress}>
        <Icon name={icon} width={24} height={24} fill={iconColor} />
        <PageSpace size={4} />
        <Text label={{key: label}} color={textColor} align="center" />
      </Card>
    );
  }
);

export default React.memo(QattaCard);
