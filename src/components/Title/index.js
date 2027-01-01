// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './style';
import Text from '../TextV2';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  title: string,
  action: {label: string, action: () => void},
  style: any,
};
export const Title = (props: Props) => {
  const {AppStylesV2} = useTheme();
  return (
    <View
      {...getTestId('View.698af7b3-a3e9-43ea-9666-d27502cf12fc')}
      style={[style.mainContainer, props.style]}>
      <Text
        {...getTestId('Text.0231c3d3-7d7a-488a-9cbc-2fddc3492a60')}
        size={5}
        weight={'bold'}
        style={{color: AppStylesV2.content_heading}}>
        {props.title}
      </Text>
      {props.action && (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.5b238d5e-8bf5-432b-8409-c6bc4b9b1cba'
          )}
          onPress={props.action.action}
          hitSlop={{top: 10, bottom: 10, left: 5, right: 5}}>
          <Text
            {...getTestId('Text.ecad051e-4ef0-4345-b934-b4a5ecc2c0a8')}
            size={3}
            weight={'regular'}
            style={{color: AppStylesV2.content_action}}>
            {props.action.label}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
