// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  borderColor: string,
  style?: Object,
};

export const PageDivider = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  return (
    <View
      {...getTestId('View.53e64070-5e19-402c-9e08-77fb4f336625')}
      style={[
        {
          borderWidth: 1,
          borderColor: props.borderColor ?? AppStylesV2.border_default,
        },
        props.style,
      ]}
    />
  );
};
