// @flow
import * as React from 'react';
import {Animated, View} from 'react-native';
import style from './indicator.style';
import {Util} from '../../util';
import type {BannerType} from './index';

type Props = BannerType & {
  animationVar: any,
  length: number,
};
export const Indicator = (props: Props): * => {
  return (
    <View style={style.mainContainer}>
      {new Array(props.length).fill(null).map((_, index) => {
        return (
          <Animated.View
            key={index}
            style={[
              style.item,
              {
                backgroundColor: props.animationVar.interpolate({
                  inputRange: new Array(props.length)
                    .fill(null)
                    .map((_, inputIndex) => {
                      return inputIndex * props.height;
                    }),
                  outputRange: new Array(props.length)
                    .fill(null)
                    .map((_, subIndex) => {
                      if (subIndex === index) {
                        return `rgba(${Util.Functions.HexToRgb(
                          props.indicatorColor,
                        )},1)`;
                      } else {
                        return `rgba(${Util.Functions.HexToRgb(
                          props.indicatorColor,
                        )},0.5)`;
                      }
                    }),
                }),
              },
            ]}
          />
        );
      })}
    </View>
  );
};
