//@flow

import type {Node} from 'react';

import * as React from 'react';
import {StyleSheet} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {heightPercentageToDP} from 'react-native-responsive-screen';
import {useStyle} from 'src/Theme/useStyle';

type ScrollViewProps = React.ElementConfig<typeof KeyboardAwareScrollView>;

type Props = {...ScrollViewProps, children: Node};

export const ScrollViewWrapper = ({children, ...props}: Props): Node => {
  const styles = useStyle(style);
  return (
    <KeyboardAwareScrollView
      enableOnAndroid
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
      {...props}>
      {children}
    </KeyboardAwareScrollView>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    contentContainer: {paddingBottom: heightPercentageToDP(15)},
  });
