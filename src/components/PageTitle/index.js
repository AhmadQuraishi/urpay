// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';

import Text from '../Text';
import style from './style';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  title: string,
  style: any,
  size: number,
  color: string,
};
export const PageTitle = (props: Props) => {
  const {AppStylesV2} = useTheme();

  return (
    <View
      {...getTestId('View.df9eeeb4-dc2d-4e10-994f-da544a4a04f8')}
      style={[style.mainContainer, props.style]}>
      <Text
        {...getTestId('Text.6cbaad19-72d7-4bac-b4a7-bc7350a5c402')}
        size={props.size || 8}
        weight={'bold'}
        style={{color: props.color || AppStylesV2.content_heading}}>
        {props.title}
      </Text>
    </View>
  );
};
