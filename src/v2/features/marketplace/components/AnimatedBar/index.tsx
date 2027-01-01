import React from 'react';
import {StyleProp, View, ViewStyle} from 'react-native';
import Icon from 'src/v2/components/atoms/media/icon';
import style from './style';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import {useTranslation} from 'react-i18next';
import Avatar from 'src/v2/components/atoms/avatar';
import Button from 'src/v2/components/atoms/button';
import Card from 'src/v2/components/atoms/card';

interface AnimatedBarProps {
  leadingIcon?: string;
  trailingIcon?: string;
  onXPress?: () => void;
  onPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
}

const AnimatedBar = ({
  leadingIcon = 'mpPercentageZigzagV2',
  trailingIcon = 'mpCloseV2',
  containerStyle,
  onPress,
  onXPress,
}: AnimatedBarProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  return (
    <Card style={[styles.container, containerStyle]} onPress={onPress}>
      <View style={styles.leftSection}>
        <Icon
          name={leadingIcon}
          height={24}
          fill={AppStylesV2.primary}
          width={24}
        />
        <Text
          label={{key: 'neopStore.Explore.Hint'}}
          numberOfLines={1}
          textSize="S"
          color={AppStylesV2.button_primary}
          style={{paddingHorizontal: 8}}
        />
      </View>
      <Button
        iconName={trailingIcon}
        onPress={onXPress}
        type="icon_action"
        iconFill={AppStylesV2.primary}
        iconSize={20}
        style={{backgroundColor: 'transparent'}}
      />
    </Card>
  );
};

export default AnimatedBar;
