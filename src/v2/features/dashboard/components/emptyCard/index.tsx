import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Button from 'src/components/ButtonV2';
import {View} from 'react-native';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import IconsV2 from 'src/components/IconsV2';
import {memo} from 'react';

const EmptyCard = ({height, onPress, iconName, title, subTitle}) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  return (
    <View style={[style.card, {height: height}]}>
      <View style={style.container}>
        <View style={style.textContainer}>
          <Text size="16" weight="bold" color={AppStylesV2.content_body}>
            {title}
          </Text>
          <Text
            size="10"
            color={AppStylesV2.content_paragraph}
            numberOfLines={3}>
            {subTitle}
          </Text>
        </View>

        {onPress && (
          <Button
            type="primary"
            label="Retry"
            size="small"
            style={style.button}
            action={onPress}
          />
        )}
      </View>

      <View style={style.iconContainer}>
        <IconsV2
          fill={AppStylesV2.content_disabled}
          name={iconName}
          height={height}
        />
      </View>
    </View>
  );
};

export default memo(EmptyCard);
