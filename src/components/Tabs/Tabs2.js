// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableOpacity, ScrollView} from 'react-native';
import styles from './Tabs2Style';
import Text from '../TextV2';
import Icon from '../IconsV2/index';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  activeTab: number,
  items: Array<string>,
  color?: string,
  onPress: (index: number) => void,
  style?: any,
  withIcon?: {name: string, size?: number},
};
export const Tabs = ({activeTab = 0, ...props}: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  return (
    <ScrollView
      {...getTestId('ScrollView.3aacc7af-6bd3-4b49-a2b0-e3536da7546d')}
      horizontal={true}
      contentContainerStyle={[{paddingVertical: 10}, props.style]}>
      {props.items.map((item, index) => {
        return (
          <TouchableOpacity
            {...getTestId(
              'TouchableOpacity.caf1fe67-3aed-4914-ba25-e223db2b1bba'
            )}
            key={index}
            style={[
              style.tabStyle,
              activeTab === index
                ? style.activeTabMultipleOption
                : style.notActiveTabMultipleOption,
            ]}
            onPress={props.onPress.bind(this, index)}>
            {props.withIcon && (
              <Icon
                {...getTestId('Icon.7444f5b2-0205-49c7-94e2-ac6dc7405d61')}
                name={props.withIcon?.name}
                fill={
                  activeTab === index
                    ? AppStylesV2.content_inverted
                    : AppStylesV2.primary
                }
                height={props.withIcon?.size ? props.withIcon?.size : 15}
                style={{marginRight: 5}}
                width={props.withIcon?.size ? props.withIcon?.size : 15}
              />
            )}
            <Text
              {...getTestId('Text.e3a6ac03-a988-4eda-a663-42a77cf2dd98')}
              size={'12'}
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
};
