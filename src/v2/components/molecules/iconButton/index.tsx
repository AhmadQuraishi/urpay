import React, {useMemo} from 'react';
import Button, {IButtonProps} from '../../atoms/button';
import {StyleProp, View, ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Text, {LabelTranslationType} from '../../atoms/text';

interface IIconButtonProps {
  iconName: string;
  label: LabelTranslationType;
  appearance?: IButtonProps['appearance'];
  onPress?: IButtonProps['onPress'];
  style?: StyleProp<ViewStyle>;
  type?: IButtonProps['type'];
  textColor?: string;
}
const IconButton: React.FC<IIconButtonProps> = ({
  appearance = 'button_large',
  iconName,
  label,
  onPress,
  style,
  textColor,
  type,
}) => {
  const viewStyle = useStyle(styles);

  const combinedStyle = useMemo(() => {
    return [viewStyle.container, style];
  }, [viewStyle, style]);

  return (
    <View style={combinedStyle}>
      <Button
        appearance={appearance}
        iconName={iconName}
        onPress={onPress}
        type={type || 'icon_button'}
      />
      <Text
        label={label}
        numberOfLines={2}
        textSize={viewStyle.text.size}
        color={textColor || viewStyle.text.color}
      />
    </View>
  );
};

export default IconButton;
