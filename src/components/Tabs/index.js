// @flow
import * as React from 'react';
import {View, TouchableOpacity, ScrollView} from 'react-native';
import styles from './style';
import Text from '../Text';
import {Util} from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  type: 0 | 1 | 2,
  activeTab: number,
  items: Array<string>,
  color?: string,
  onPress: (index: number) => void,
  style?: any,
  disabled: boolean,
};
export const Tabs = ({activeTab = 0, disabled = false, ...props}: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  if (props.type === 0) {
    return (
      <View style={[style.mainContainer, props.style]}>
        {props.items.map((item, index) => {
          return (
            <TouchableOpacity
              {...getTestId(`tab-${index}`)}
              key={index}
              style={[
                style.heightlightItem,
                activeTab === index ? style.activeTab : null,
              ]}
              onPress={props.onPress.bind(this, index)}
              disabled={disabled}>
              <Text
                size={5}
                style={[
                  style.itemText,
                  activeTab === index ? style.activeItemText : null,
                ]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  } else if (props.type === 1) {
    return (
      <View style={[style.mainContainerUnderlineStyle, props.style]}>
        {props.items.map((item, index) => {
          return (
            <TouchableOpacity
              {...getTestId(`tab-${index}`)}
              key={index}
              style={[
                style.heightlightItemUnderline,
                {
                  borderBottomColor:
                    activeTab === index
                      ? props.color || AppStylesV2.border_action
                      : `rgba(${Util.Functions.HexToRgb(props.color)},0.2)`,
                },
              ]}
              disabled={disabled}
              onPress={props.onPress.bind(this, index)}>
              <Text
                size={6}
                weight={activeTab === index ? 'bold' : 'regular'}
                style={[
                  style.itemText,
                  {
                    color:
                      activeTab === index
                        ? props.color || AppStylesV2.content_action
                        : `rgba(${Util.Functions.HexToRgb(props.color)},0.7)`,
                  },
                ]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  } else {
    return (
      <ScrollView
        horizontal={true}
        contentContainerStyle={[{paddingVertical: 10}, props.style]}>
        {props.items.map((item, index) => {
          return (
            <TouchableOpacity
              {...getTestId(`tab-${index}`)}
              key={index}
              style={[
                style.heightlightItemMultipleOption,
                activeTab === index
                  ? style.activeTabMultipleOption
                  : style.notActiveTabMultipleOption,
              ]}
              onPress={props.onPress.bind(this, index)}>
              <Text
                size={5}
                style={[
                  style.itemText,
                  activeTab === index
                    ? style.activeItemTextMultipleOption
                    : style.notActiveItemTextMultipleOption,
                ]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    );
  }
};
