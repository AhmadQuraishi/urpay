// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import styles from './style';
import Icon from '../Icons';
import Text from '../Text';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  actions: {label: string, action(): void, icon: string}[],
};
export const TabsActions = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  return (
    <View
      {...getTestId('View.d35b40ff-455f-443d-b8b7-d0d1c7ea1369')}
      style={style.actionsContainer}>
      {props.actions.map((action, index) => (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.167e8d9a-8f85-4c76-a59a-088eba2e5b2f'
          )}
          key={index}
          onPress={action.action}
          style={style.actionContainer}>
          <Icon
            {...getTestId('Icon.d304c09e-4ae5-4fd0-9063-96a9370cfc27')}
            name={action.icon}
            width={20}
            height={20}
            fill={AppStylesV2.content_inverted}
          />
          <Text
            {...getTestId('Text.ddc469bd-7339-42c0-8bab-62bede6b05be')}
            weight={'regular'}
            size={5}
            style={{
              color: AppStylesV2.content_inverted,
              marginTop: 2,
            }}>
            {action.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
