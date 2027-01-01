// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import style from './style';
import {ViewStyle} from 'react-native';
import Card from '../CardV2';
import IconsV2 from '../IconsV2';
import Text from '../TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onPress: () => {},
  label: string,
  labelSize: string,
  labelAlign: string,
  iconName: string,
  iconSize: string,
  iconFill?: string,
  labelColor?: string,
  style?: ViewStyle,
};

export const CardButton = (props: Props) => {
  const {AppStylesV2} = useTheme();
  return (
    <Card
      style={[style.mainContainer, props.style]}
      isDisabled={false}
      onPress={props.onPress}>
      <IconsV2
        {...getTestId('Icon.82a35d61-63f0-4910-95fd-7880a7c351a1')}
        name={props.iconName}
        fill={props.iconFill}
        width={props.iconSize ? props.iconSize : 25}
        height={props.iconSize ? props.iconSize : 25}
      />
      <Text
        {...getTestId('Text.e7ae9a29-5aa1-4d7a-b3ec-2a6e827716db')}
        size={props.labelSize ? props.labelSize : 5}
        weight={'regular'}
        align={props.labelAlign}
        style={style.label}
        color={props.labelColor ? props.labelColor : AppStylesV2.content_body}>
        {props.label}
      </Text>
    </Card>
  );
};
