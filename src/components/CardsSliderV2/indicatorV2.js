// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import styles from './indicator.style';
import {IndicatorItemV2} from './indicatorItemV2';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  activeIndex: number,
  width?: number,
  indicatorColor: string,
  length: number,
  indicatorItemColor: string,
  containerStyle?: Object,
};
export const IndicatorV2 = (props: Props): * => {
  const style = useStyle(styles);

  return (
    <View
      {...getTestId('View.cc554238-49fa-4e9d-9fa7-267eed30c27d')}
      style={[style.mainContainer, props.containerStyle]}>
      {new Array(props.length).fill(null).map((_, index) => (
        <IndicatorItemV2
          {...getTestId(
            'IndicatorItemV2.0180c281-6a2e-4bab-9319-abad125af96f.' + index
          )}
          key={`IndicatorItemV2-${index}`}
          index={index}
          isActive={props.activeIndex === index}
          indicatorItemColor={props.indicatorItemColor}
        />
      ))}
    </View>
  );
};
