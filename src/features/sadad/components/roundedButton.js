import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import type {TextStyle, ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

import Text from 'src/components/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import getTestId from 'src/util/getTestId';

type Props = {
  theme?: 'light' | 'dark',
  buttonStyle?: ViewStyle,
  textStyle?: TextStyle,
  onPress: () => any,
  title: string,

}

export const RoundedButton = (props: Props) => {

  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const {theme = 'light', title, onPress, textStyle, buttonStyle} = props;
  const isDarkTheme = false;

  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.736923c6-2764-4ecb-b11a-9b815d040889')}
      style={[
        styles.button,
        buttonStyle,
      ]}
      onPress={onPress}>
      <Text
        {...getTestId('Text.1febd548-4fdc-4fa3-b3a4-a5a06f028b00')}
        color={
          !isDarkTheme ? AppStylesV2.content_tabBar : AppStylesV2.content_inverted
        }
        size="12"
        style={textStyle}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const style = AppStylesV2 => StyleSheet.create({
  header: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 24,
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  selectAllButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 100,
  },
});
