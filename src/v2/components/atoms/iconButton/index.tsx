import React, { useMemo } from 'react';
import Button, { IButtonProps } from '../button';
import { StyleProp, ViewStyle } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import Text, { LabelTranslationType } from '../text';
import { BUTTON_TYPES } from '../button/constants';
import View from '../view';

interface IIconButtonProps {
  iconName: string;
  label: LabelTranslationType;
  appearance?: IButtonProps['appearance'];
  onPress?: IButtonProps['onPress'];
  style?: StyleProp<ViewStyle>;
  type?: IButtonProps['type'];
  textColor?: string;
  skeleton?: boolean;
  disabled?: boolean;
}
const IconButton: React.FC<IIconButtonProps> = ({
  appearance = 'button_large',
  iconName,
  label,
  onPress,
  style,
  textColor,
  type,
  skeleton,
  disabled,
}) => {
  const viewStyle = useStyle(styles);

  const combinedStyle = useMemo(() => {
    return [viewStyle.container, style];
  }, [viewStyle, style]);

  return (
    <View style={combinedStyle} skeleton={skeleton}>
      <Button
        appearance={appearance}
        iconName={iconName}
        onPress={onPress}
        type={type || BUTTON_TYPES.ICON_BUTTON}
        disabled={disabled}
      />
      <Text
        label={label}
        numberOfLines={2}
        textSize={viewStyle.text.size}
        color={disabled ? viewStyle.text.disabled : (textColor || viewStyle.text.color)}
      />
    </View>
  );
};

export default React.memo(IconButton);
