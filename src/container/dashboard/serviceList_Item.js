// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {I18nManager, TouchableOpacity, View} from 'react-native';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import styles from './servicesList.style';
import {useStyle} from 'src/Theme/useStyle';
import {CheckValidation} from 'src/components/CheckValidation';

type Props = {
  label: string,
  iconName: string,
  action: () => {},
};
export const ServicesList_Item = (props: Props) => {
  const style = useStyle(styles);
  return (
    <CheckValidation
      {...getTestId('CheckValidation.e173fa18-db04-467f-bdff-e3256f5db4c6')}>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.e96d5319-656d-4ccb-932b-82b85296f610')}
        onPress={props.action}
        style={style.itemContainer}>
        <View
          {...getTestId('View.073a1c04-c93c-4fdb-b0f7-344123197259')}
          style={style.label}>
          <Icon
            {...getTestId('Icon.a50a78bb-a103-4b15-831e-93d64b403fa9')}
            name={props.iconName}
            height={30}
            width={30}
            style={style.leftIcon}
          />
          <Text
            {...getTestId('Text.8f71e4b1-1970-4217-92bd-86e4184faeac')}
            size={8}>
            {props.label}
          </Text>
        </View>
        <Icon
          {...getTestId('Icon.cfb32f7a-f5a7-4309-9633-e8bd345b197e')}
          name={'RightArrow'}
          height={14}
          width={14}
          style={{
            transform: [
              {
                rotateZ: I18nManager.isRTL ? '180deg' : '0deg',
              },
            ],
          }}
        />
      </TouchableOpacity>
    </CheckValidation>
  );
};
