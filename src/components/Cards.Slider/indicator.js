// @flow
import * as React from 'react';
import {Animated, View} from 'react-native';
import style from './indicator.style';
import {Util} from '../../util';
import {IndicatorItem} from './indicatorItem';

type Props = {
  activeIndex: number,
  width: number,
  indicatorColor: string,
  animationVar: any,
  length: number,
};
export const Indicator = (props: Props): * => {
  return (
    <View style={style.mainContainer}>
      {new Array(props.length).fill(null).map((_, index) => {
        return <IndicatorItem isActive={props.activeIndex === index} />;
      })}
    </View>
  );
};
