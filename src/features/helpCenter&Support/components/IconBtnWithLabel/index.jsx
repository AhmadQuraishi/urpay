import React from 'react';
import TextV2 from 'src/components/TextV2';
import {TouchableOpacity, View} from 'react-native';
import Icon from 'src/components/IconsV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {styles as style} from './styles';
import {PageSpace} from 'urpay/components';

export const IconBtnWithLabel = ({
  label,
  labelColor,
  icon_background,
  icon_fill,
  onPress,
  iconName,
}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  return (
    <TouchableOpacity onPress={onPress} style={styles.touchable}>
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: icon_background || AppStylesV2.button_tertiary,
          },
        ]}>
        <Icon
          name={iconName || 'cancel'}
          fill={icon_fill || AppStylesV2.content_action}
        />
      </View>
      <PageSpace size={5} />
      <TextV2
        size={'14'}
        weight={'reguler'}
        style={[
          styles.label,
          {
            color: labelColor ?? AppStylesV2.content_action,
          },
        ]}>
        {label}
      </TextV2>
    </TouchableOpacity>
  );
};
