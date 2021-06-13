// @flow
import * as React from 'react';
import {Platform, KeyboardAvoidingView as KeyboardView} from 'react-native';
import {Formik} from 'formik';

const KeyboardAvoidingView = (props: {children: *}): * => {
  return (
    <KeyboardView
      keyboardverticalOffset={100}
      style={{flexGrow: 1, overflow: 'hidden'}}
      behavior={Platform.OS === 'ios' ? 'padding' : null}>
      {props.children}
    </KeyboardView>
  );
};

export default KeyboardAvoidingView;
