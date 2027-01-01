// @flow
import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import styles from './style';
import getTestId from 'src/util/getTestId';
import {useStyle} from 'src/Theme/useStyle';
import CardV2 from '../CardV2';

type Props = {
  style?: any,
  onPress: () => void,
  isDisabled: boolean,
  setRef: (ref: any) => void,
  onLongPress?: () => void,
  borderRadius?: number,
  withShadow?: boolean,
  backgroundColor?: string,
  blurred?: boolean,
  blurAmount?: number,
  children: Node,
  blurredViewStyle?: ViewStyle,
  squircleParams?: Object,
  withEdg?: boolean,
};

const Card = (props: Props) => {
  return <CardV2 {...props} />;
};

export default Card;
