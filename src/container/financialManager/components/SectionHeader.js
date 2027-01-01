import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import Text from '../../../components/TextV2';
import Button, {ButtonProps} from '../../../components/ButtonV2';

type Props = {
  titleProps?: TitleProps,
  buttonProps: ButtonProps,
  containerStyle?: *,
  hideButton?: boolean,
};

export type TitleProps = {
  label?: string,
  size?: string,
  color?: string,
  weight?: string,
  align?: string,
  style?: *,
};

const SectionHeader = React.memo((props: Props) => {
  const {titleProps, buttonProps, containerStyle, hideButton} = props;
  return (
    <View
      {...getTestId('View.74fceb13-9402-43a6-8bb4-025b01086f0e')}
      style={[styles.container, containerStyle]}>
      <Text
        {...getTestId('Text.9ecb745e-e42c-485c-84fc-534674a52640')}
        {...titleProps}>{titleProps?.label}</Text>
      {!hideButton && buttonProps && <Button {...buttonProps} />}
    </View>
  );
});

export default SectionHeader;

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
