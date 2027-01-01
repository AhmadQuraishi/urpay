// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import Text from '../TextV2';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  setAmount: (string) => void,
  containerStyle: ViewStyle,
  amount: Array<string | number>,
};
export const SuggestedAmounts = (props: Props) => {
  const {AppStylesV2} = useTheme();
  return (
    <View
      {...getTestId('View.dd502fad-8e18-49e6-96fc-d5cdad8070ca')}
      style={[{flexDirection: 'row'}, props.containerStyle]}>
      {props.amount?.map?.((amnt, index) => {
        return (
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.2ea9eaad-ffb9-4503-a36a-542219db8ac6.' + index
            )}
            onPress={props.setAmount.bind(this, amnt)}
            style={{
              marginHorizontal: 4,
              borderRadius: 16,
              paddingHorizontal: 16,
              paddingVertical: 12,
              backgroundColor: AppStylesV2.button_secondary,
              minHeight: 41,
              minWidth: '20%',
            }}>
            <View
              {...getTestId(
                'View.748751c0-c1a9-4e21-8f25-594abe413247.' + index
              )}
              style={[
                {
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                },
              ]}>
              <Text
                {...getTestId(
                  'Text.bfe639c0-a19e-48c0-b1a5-83f427656d46.' + index
                )}
                size={'14'}
                color={AppStylesV2.content_action}
                weight={'bold'}>
                {amnt}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
