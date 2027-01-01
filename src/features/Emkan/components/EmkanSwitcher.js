//@flow

import type {Node} from 'react';

import * as React from 'react';
import {StyleSheet, View} from 'react-native';
import {Switcher as NativeSwitcher} from '../../../components/InputFieldsV2';
import Text from '../../../components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  label?: string,
  value?: boolean,
  onChange?: () => void | Promise<void>,
};

export const Switcher = ({onChange, value, label}: Props): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  return (
    <View style={styles.row}>
      <NativeSwitcher value={value} onChange={onChange} />
      <Text
        size="12"
        color={AppStylesV2.content_paragraph}
        style={styles.toggleText}>
        {label}
      </Text>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    toggleText: {marginTop: 10},
    row: {alignItems: 'center', gap: 10, flexDirection: 'row'},
  });
