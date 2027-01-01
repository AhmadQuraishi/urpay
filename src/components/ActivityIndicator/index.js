// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {ActivityIndicator as Loader} from 'react-native';
import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  color?: string,
  size?: 'large' | 'small',
};
export const ActivityIndicator = ({size = 'small', ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const isIOS = Util.Functions.IsIOS();

  return (
    <Loader
      {...getTestId('Loader.9df89ae0-7125-4b0c-943c-bd908beb8ece')}
      {...props}
      size={size}
      color={AppStylesV2.content_heading}
    />
  );
};
