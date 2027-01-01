// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  isHorizontal?: boolean;
  size?: number;
};
export const PageSpace = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();

  if (props.isHorizontal === true) {
    return (
      <View
        {...getTestId('View.92c3e127-fe16-4053-b69f-23410c193d79')}
        style={{width: props.size || AppStylesV2.page_padding}}
      />
    );
  } else {
    return (
      <View
        {...getTestId('View.83414e9e-aa15-421b-bae9-0351d20bfbe1')}
        style={{height: props.size || AppStylesV2.page_padding}}
      />
    );
  }
};
