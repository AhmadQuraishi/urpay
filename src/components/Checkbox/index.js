// @flow
import * as React from 'react';
import {View, Animated, TouchableOpacity} from 'react-native';
import Icon from '../Icons';
import styles from './style';
import getTestId from 'src/util/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {CheckBoxV2} from '../CheckboxV2';
type Props = {
  color?: string,
  id: string,
  size?: number,
  isActive: boolean,
  onClick: () => void,
  isDisabled?: boolean,
  style?: string,
  form?: any,
  field?: any,
  type?: string,
};
export const CheckBox = ({size = 20, isDisabled = false, ...props}: Props) => {
  return <CheckBoxV2 {...props} />;
};
