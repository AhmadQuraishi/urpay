import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';

import Icon from '../../../components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const ShareOption = (props) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  return (
    <TouchableOpacity
      {...getTestId(`share-option-${props?.title}`)}
      onPress={props?.onPress}
      style={[styles.container, props?.containerStyle]}>
      <View style={styles.iconContainer}>
        <Icon
          name={props?.icon ?? ''}
          width={props?.size || 18}
          height={props?.size || 18}
          fill={props?.fill || AppStylesV2.content_action}
          style={props?.iconStyle}
        />
      </View>
      <Text
        size={14}
        color={AppStylesV2.content_action_light}
        align={'center'}
        style={styles.title}>
        {props?.title}
      </Text>
    </TouchableOpacity>
  );
};

export default ShareOption;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {},
    iconContainer: {
      height: 56,
      width: 56,
      padding: 14,
      borderRadius: 30,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: AppStylesV2.button_secondary,
    },
    title: {
      lineHeight: 17,
      marginTop: 5,
    },
  });
