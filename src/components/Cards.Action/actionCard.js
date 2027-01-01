// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import style from './actionCard.style';
import getTestId from 'src/util/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import IconsV2 from '../IconsV2';
import Text from '../TextV2/TextV2';

type Props = {
  index?: number,
  withMargin?: boolean,
  label: string,
  icon?: string,
  iconSize?: number,
  style?: any,
  labelStyle?: string,
  iconStyle?: any,
  iconFill?: string,
};
export const ActionCard = ({iconSize = 20, ...props}: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  return (
    <View style={props.style}>
      <TouchableOpacity
        onPress={props.action}
        {...getTestId(`ActionCard-card-item-${props.index}`)}>
        <View
          index={props.index}
          // onPress={props.action}
          style={[
            style.mainContainer,
            props.withMargin === true ? style.withMargin : null,
          ]}>
          <IconsV2
            name={props.icon}
            width={iconSize}
            height={iconSize}
            style={props.iconStyle}
            fill={props?.iconFill ?? AppStylesV2.button_primary}
          />
        </View>
        <Text
          size={'12'}
          align={'center'}
          numberOfLines={2}
          style={props.labelStyle}>
          {props.label}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
