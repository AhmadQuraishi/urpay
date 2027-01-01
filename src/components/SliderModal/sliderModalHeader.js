// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import style from './sliderModalHeader.style';
import Icon from '../Icons';
import {GradientContainer} from '../GradientContainer';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  close: () => void,
  bgColor: string,
  headerIcon: string,
};
export const SliderModalModalHeader = ({headerIcon = 'ArrowDownWithLine', ...props}: Props): * => {
  const {AppStylesV2} = useTheme();

  return (
    <View
      {...getTestId('View.78010654-5c7b-4fa6-9d47-6525fc971143')}
      style={style.mainContainer}>
      <View
        {...getTestId('View.c5a5bc15-f2ec-4b87-a02e-92bf9ccbb333')}
        style={style.topIconContainer}>
        <Icon
          {...getTestId('Icon.39cd1d21-0fc4-4c83-9242-57855a940470')}
          name={'TopupCurve'}
          width={200}
          height={70}
          fill={AppStylesV2.neutrals_500}
        />
        <GradientContainer
          {...getTestId(
            'GradientContainer.406bfe82-1593-4774-82b8-f011584d31b3'
          )}
          colors={AppStylesV2.gradiant_color_1}
          style={style.topIconCircle}>
          <Icon
            {...getTestId('Icon.6dd5612a-fe97-4e37-baba-bea197e481e9')}
            name={headerIcon}
            width={20}
            height={20}
            fill={AppStylesV2.content_heading}
          />
        </GradientContainer>
      </View>
    </View>
  );
};