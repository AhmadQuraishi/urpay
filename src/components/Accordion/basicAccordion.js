
import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '../Text';
import styles from './style';
import Icon from '../IconsV2';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  mainText: string,
  icon?: string,
  bodyText: string,
  action: () => void,
  iconHeight?: string,
  iconWidth?: string,
  iconFill?: string,
};

const BasicAccordion = (props: Props) => {
  const { AppStylesV2 } = useTheme()
  const style = useStyle(styles)
  const [open, setOpen] = React.useState(false);

  const handlePress = () => {
    setOpen(!open);
  };
  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.789280fd-2dca-4e99-980e-3ff5a76b88ef.' + props.index)}
      onPress={handlePress} style={style.basicAccMainContainer}>
      <View
        {...getTestId('View.47624e64-2d55-41da-b00b-f0dbc78ab756.' + props.index)}
        style={[style.basicAccContainer]}>
        <Text
          {...getTestId('Text.be527af5-7be6-4ccc-af06-be1495d57bd3.' + props.index)}
          size={6}>{props.mainText}</Text>
        <Icon

          {...getTestId('Icon.fd52916d-1e33-42de-b6cf-fb38b3d4fd9b.' + props.index)}
          name={'DownArrow'}
          width={props.iconWidth ? props.iconWidth : 20}
          height={props.iconHeight ? props.iconHeight : 20}
          fill={props.iconFill ? props.iconFill : AppStylesV2.button_primary}
          style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }}
        />
      </View>
      <View
        {...getTestId('View.02fb0474-c1f0-427d-abba-59927ea2a5a7.' + props.index)}
      >
        {open && (
          <Text
            {...getTestId('Text.8047768f-6973-465c-ba7b-533acb93db50.' + props.index)}
            size={4} style={style.basicAccText}>
            {props.bodyText}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default BasicAccordion;
