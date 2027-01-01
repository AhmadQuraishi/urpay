// @flow
import * as React from 'react';
import { View, TouchableOpacity } from 'react-native';
import styles from './switcherTabsStyle';
import Text from '../TextV2';
import { Util } from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  activeTab: number,
  items: Array<string>,
  onPress: (index: number) => Promise<void> | void,
  style?: any,
  itemContainerStyle?: any,
  height?: 56 | 68,
  theme?: 'light' | 'dark',
  unActiveColor?: string,
};
export const SwitcherTabs = (props: Props): * => {
  const style = useStyle(styles);
  const { AppStylesV2 } = useTheme();

  const getInactiveTabColors = () => {
    return props.theme === 'light'
      ? AppStylesV2.content_paragraph
      : AppStylesV2.background_light_accent;
  };
  //TODO: add animation
  return (
    <View
      {...getTestId('View.f02c817f-26f6-4c0e-8d83-e7c0b719cced')}
      style={[
        style.mainContainer,
        props.style,
        { height: props.height ? props.height : 56 },
        {
          backgroundColor: `rgba(${Util.Functions.HexToRgb(
            getInactiveTabColors()
          )},0.1)`,
        },
      ]}
    >
      {props.items.map((item, index) => {
        return (
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.68ac7862-457a-4dfd-ba75-0e463bf10e1c.' + index
            )}
            key={index}
            style={[
              style.itemContainer,
              props.itemContainerStyle,
              {
                backgroundColor:
                  props.activeTab === index ? AppStylesV2.button_primary : null,
              },
            ]}
            onPress={props.onPress.bind(this, index)}
          >
            <Text
              {...getTestId(
                'Text.e7ce227b-5372-4836-b541-bb62889725d3.' + index
              )}
              size={props.height === 68 ? '16' : '14'}
              weight={props.activeTab === index ? 'bold' : 'regular'}
              style={[
                style.itemText,
                {
                  color:
                    props.activeTab !== index
                      ? getInactiveTabColors()
                      : AppStylesV2.content_inverted,
                },
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
