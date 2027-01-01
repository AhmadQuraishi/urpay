// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import styles from './Tabs1Style';
import Text from '../TextV2';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  activeTab: number,
  items: Array<string>,
  unActiveFontColor?: string,
  unActiveBgColor?: string,
  onPress: (index: number) => void,
  style?: any,
  isDarkBg?: boolean,
};
export const Tabs = ({activeTab = 0, ...props}: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  return (
    <View
      style={[
        style.mainContainer,
        props.style,
        {
          backgroundColor: props.isDarkBg
            ? AppStylesV2.background_light_10
            : AppStylesV2.background_gray_10,
        },
      ]}>
      {props.items.map((item, index) => {
        return (
          <TouchableOpacity
            {...getTestId(
              (props?.accessibilityLabel || props?.testID)?.replace?.(
                'testID-',
                ''
              ) +
                '.' +
                index
            )}
            key={index}
            style={[
              style.itemContainer,
              {
                backgroundColor:
                  activeTab === index ? AppStylesV2.button_primary : null,
              },
            ]}
            onPress={props.onPress.bind(this, index)}>
            <Text
              size={'14'}
              weight={activeTab === index ? 'bold' : 'regular'}
              style={[
                style.itemText,
                {
                  color:
                    activeTab !== index
                      ? AppStylesV2.content_paragraph
                      : AppStylesV2.content_inverted,
                },
              ]}>
              {item}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
