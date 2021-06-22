// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './sliderModalHeader.style';
import Icon from '../Icons';
import {AppStyles} from '../../App.style';
import {GradientContainer} from '../GradientContainer';
import Text from '../Text';

type Props = {
  close: () => void,
};
export const SliderModalModalHeader = (props: Props): * => {
  return (
    <View style={style.mainContainer}>
      <View style={style.topIconContainer}>
        <Icon
          name={'TopupCurve'}
          width={200}
          height={70}
          fill={AppStyles.body_bg_color_5}
        />
        <GradientContainer
          colors={AppStyles.gradiant_color_1}
          style={style.topIconCircle}>
          <Icon
            name={'ArrowDownWithLine'}
            width={20}
            height={20}
            fill={AppStyles.base_color_10}
          />
        </GradientContainer>
      </View>
    </View>
  );
};
