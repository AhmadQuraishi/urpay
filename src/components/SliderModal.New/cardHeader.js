// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './cardHeader.style';
import Icon from '../../components/Icons';
import {AppStyles} from '../../App.style';
import {GradientContainer} from '../GradientContainer';
import Text from '../../components/Text';

type Props = {
  close: () => void,
  header: string,
};
export const _CardHeader = (props: Props): * => {
  return (
    <View style={style.mainContainer}>
      <View style={style.topIconContainer}>
        <Icon
          name={'TopupCurve'}
          width={200}
          height={70}
          fill={AppStyles.body_bg_color_4}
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
      <Text
        size={8}
        weight={'bold'}
        color={AppStyles.base_color_1}
        style={style.title}>
        {props.header}
      </Text>
    </View>
  );
};
