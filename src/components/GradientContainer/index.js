// @flow

import * as React from 'react';
import {View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import getTestId from 'urpay/utils/getTestId';

type Props = {
  transparent?: boolean,
  style?: any,
  colors: Array<string>,
  children?: React.Node,
  locations?: number[],
};
export const GradientContainer = (props: Props): React.Node => {
  const x = React.useRef({x: 1, y: 0}).current;
  const y = React.useRef({x: 1, y: 1}).current;

  if (props.transparent === true) {
    return (
      <View
        {...getTestId('View.36fcd0d3-83b9-4a09-baa4-3991730ea25f')}
        style={props.style}>
        {props.children}
      </View>
    );
  } else {
    return (
      <LinearGradient
        {...getTestId('LinearGradient.294eb1d3-0817-4360-8ba2-e1b9cd5f14de')}
        colors={props.colors}
        start={x}
        end={y}
        style={props.style}
        locations={props.locations}>
        {props.children}
      </LinearGradient>
    );
  }
};
