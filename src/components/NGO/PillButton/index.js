// @flow

import React from 'react';
import {TouchableOpacity, StyleSheet} from 'react-native';
import TextV2 from '../../TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const PillButton = ({id, title, onSelect, isSelected}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const backgroundColor = isSelected
    ? AppStylesV2.primary
    : AppStylesV2.background_light;
  const textColor = isSelected
    ? AppStylesV2.content_inverted
    : AppStylesV2.primary;

  return (
    <TouchableOpacity
      onPress={() => onSelect(id)}
      style={[styles.button, {backgroundColor}]}>
      <TextV2 size={12} style={[styles.text, {color: textColor}]}>
        {title}
      </TextV2>
    </TouchableOpacity>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    button: {
      paddingHorizontal: 16,
      paddingVertical: 14,
      borderRadius: 100,
      marginHorizontal: 4,
      marginVertical: 4,
      // for iOS
      shadowcolor: AppStylesV2.content_heading,
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.05,
      shadowRadius: 5,
      // for Android
      elevation: 5,
    },
    text: {
      textAlign: 'center',
    },
  });
export default PillButton;
