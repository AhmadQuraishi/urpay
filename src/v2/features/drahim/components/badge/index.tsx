import React, { memo } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import Icon from 'src/v2/components/atoms/media/icon';
import Text, { LabelTranslationType } from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import styles from './styles';

export interface IBadgeProps {
  label: LabelTranslationType;
  iconName?: string;
  backgroundColor: string;
  contentColor: string;
  weight?: 'medium' | 'bold';
  style?: StyleProp<ViewStyle>;
}

const Badge: React.FC<IBadgeProps> = ({ label, iconName, backgroundColor, contentColor, weight = 'medium', style }) => {
  const viewStyle = useStyle(styles);
  return (
    <View style={[viewStyle.badge, style, { backgroundColor }]}>
      {iconName && <Icon name={iconName} width={14} height={14} fill={contentColor} />}
      <Text label={label} textSize="XS" weight={weight} color={contentColor} />
    </View>
  );
};

export default memo(Badge);
