// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import styles from './indicator.style';
import {IndicatorItem} from './indicatorItem';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  activeIndex: number,
  width: number,
  indicatorColor: string,
  animationVar: any,
  length: number,
  style?: string,
};
export const Indicator = (props: Props): * => {
  const style = useStyle(styles);

  return (
    <View
      {...getTestId('View.2a4be501-ea38-43bb-a958-18416be404ab')}
      style={[style.mainContainer, props?.style]}>
      {new Array(props.length).fill(null).map((_, index) => {
        return (
          <IndicatorItem
            {...getTestId('IndicatorItem.cd9e15d9-9e8a-4580-ab4f-0beff9fd6c91')}
            isActive={props.activeIndex === index}
          />
        );
      })}
    </View>
  );
};
