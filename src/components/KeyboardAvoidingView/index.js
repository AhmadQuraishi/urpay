// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {
  Platform,
  KeyboardAvoidingView as KeyboardView,
  AccessibilityInfo,
} from 'react-native';
import {Formik} from 'formik';
import {useEffect, useState} from 'react';

type Props = {
  children: React.Node,
  keyboardVerticalOffset?: number,
  behavior?: 'padding' | 'height' | 'position',
};

const KeyboardAvoidingView = (props: Props): * => {
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  useEffect(() => {
    checkIsReducedMotionEnabled().then();
  }, []);
  const checkIsReducedMotionEnabled = async () => {
    const isMotionReduced = await AccessibilityInfo.isReduceMotionEnabled();
    setIsReducedMotion(isMotionReduced);
  };
  return (
    <KeyboardView
      {...getTestId('KeyboardView.1162576b-3437-4dbe-bfdc-4ef03e8c2b86')}
      enabled={Platform.OS === 'ios' ? !isReducedMotion : true}
      keyboardVerticalOffset={props?.keyboardVerticalOffset}
      style={{flexGrow: 1, overflow: 'hidden'}}
      behavior={props?.behavior || Platform.OS === 'ios' ? 'padding' : null}>
      {props.children}
    </KeyboardView>
  );
};

export default KeyboardAvoidingView;
