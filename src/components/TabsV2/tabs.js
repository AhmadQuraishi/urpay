// @flow
import * as React from 'react';
import {TouchableOpacity, View, ScrollView} from 'react-native';
import tabStyles from './tabStyle';
import Text from '../TextV2';
import Icon from '../IconsV2';
import _ from 'lodash';
import getTestId from 'urpay/utils/getTestId';
import type {
  TextStyle,
  ViewStyle,
} from 'react-native/Libraries/StyleSheet/StyleSheet';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export type TabsProps = {
  activeTab: number,
  items: Array<{
    text: string,
    icon?: string,
    iconSize?: number,
    disabled?: boolean,
  }>,
  onPress: (index: number) => void,
  style?: any,
  height?: 38,
  multiSelect?: boolean,
  type: 'scroll' | 'wrap',
  selectedItems?: Array<{text: string, icon?: string, iconSize?: number}>, //for multiSelect
  tabStyle?: ViewStyle,
  iconStyles?: ViewStyle,
  tabTextStyles?: TextStyle,
  iconFill?: string,
  activeIconFill?: string,
  showsHorizontalScrollIndicator?: boolean,
};

export const Tabs = ({activeTab = 0, height = 38, type = 'scroll', ...props}: TabsProps): * => {
  const {AppStylesV2} = useTheme();
  const tabStyle = useStyle(tabStyles);

  let isActive = React.useCallback(
    (inx) => {
      if (props.multiSelect) {
        const result = _.findIndex(props.selectedItems, (x) => {
          return x.text === props.items[inx].text;
        });
        return result !== -1;
      } else {
        return activeTab === inx;
      }
    },
    [props.selectedItems, props.items, activeTab]
  );

  if (type === 'scroll') {
    return (
      <ScrollView
        horizontal={true}
        contentContainerStyle={[{paddingVertical: 10}, props.style]}
        showsHorizontalScrollIndicator={
          props.showsHorizontalScrollIndicator ?? true
        }>
        {props.items.map((item, index) => {
          return (
            <TouchableOpacity
              {...getTestId(`tags-menu-${index}`)}
              key={`tags-menu-${index}`}
              style={[
                tabStyle.tabStyle,
                {height: height ? height : 38},
                isActive(index)
                  ? props?.activeTabStyle ?? tabStyle.activeTabMultipleOption
                  : props?.inActiveTabStyle ??
                    tabStyle.notActiveTabMultipleOption,
                item.disabled ? {display: 'none'} : undefined,
              ]}
              onPress={props.onPress.bind(this, index)}>
              {item?.icon && (
                <Icon
                  name={item?.icon}
                  fill={
                    isActive(index)
                      ? AppStylesV2.chips_active_content
                      : AppStylesV2.chips_inactive_content
                  }
                  height={item?.iconSize ? item?.iconSize : 15}
                  style={[{marginRight: 5}, props.iconStyles]}
                  width={item?.iconSize ? item?.iconSize : 15}
                />
              )}
              <Text
                {...getTestId(`tags-menu-Text-${index}`)}
                size={'12'}
                style={[
                  isActive(index)
                    ? props?.activeTextStyle ??
                      tabStyle.activeItemTextMultipleOption
                    : props?.inActiveTextStyle ??
                      tabStyle.notActiveItemTextMultipleOption,
                ]}>
                {item?.text}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    );
  }
  return (
    <View
      style={[
        {paddingVertical: 10, flexDirection: 'row', flexWrap: 'wrap'},
        props.style,
      ]}>
      {props.items.map((item, index) => {
        return (
          <TouchableOpacity
            {...getTestId(`tags-menu-${index}`)}
            key={`tags-menu-${index}`}
            disabled={item.disabled}
            style={[
              tabStyle.tabStyle,
              {height: height ? height : 38},
              {marginTop: 8},
              isActive(index)
                ? props?.activeTabStyle ?? tabStyle.activeTabMultipleOption
                : props?.inActiveTabStyle ??
                  tabStyle.notActiveTabMultipleOption,
            ]}
            onPress={props.onPress.bind(this, index)}>
            {item?.icon && (
              <Icon
                name={item?.icon}
                fill={
                  isActive(index)
                    ? AppStylesV2.content_inverted
                    : AppStylesV2.primary
                }
                height={item?.iconSize ? item?.iconSize : 15}
                style={{marginRight: 5}}
                width={item?.iconSize ? item?.iconSize : 15}
              />
            )}
            <Text
              {...getTestId(`tags-menu-Text-${index}`)}
              size={'12'}
              style={[
                isActive(index)
                  ? props?.activeTextStyle ??
                    tabStyle.activeItemTextMultipleOption
                  : props?.inActiveTextStyle ??
                    tabStyle.notActiveItemTextMultipleOption,
              ]}>
              {item?.text}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
