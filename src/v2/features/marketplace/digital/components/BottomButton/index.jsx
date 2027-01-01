import React from 'react';
import {
  View, Dimensions, StatusBar, Platform, StyleSheet,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import styles from './styles';
import ButtonV2, {type ButtonProps} from 'src/components/ButtonV2';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';

const { height: windowHeight } = Dimensions.get('window');
const { height: deviceHeight } = Dimensions.get('screen');

type BottomButtonProps = ButtonProps & {
  containerStyle?: ViewStyle,
};

const BottomButton = (props: BottomButtonProps) => {
  const insets = useSafeAreaInsets();

  const bottomNavHeight = Platform.OS === 'android' ? deviceHeight - windowHeight - (StatusBar.currentHeight || 0) : 0;

  const bottomPosition = Math.max(bottomNavHeight, insets.bottom);

  const { containerStyle, ...buttonProps } = props;

  return (<View style={[ styles.container, { bottom: bottomPosition }, containerStyle ]}>
    <ButtonV2 {...buttonProps} />
  </View>);
};

export default BottomButton;
