// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {ScrollView, Platform} from 'react-native';
import KeyboardAvoidingView from '../KeyboardAvoidingView';
import {Util} from 'urpay/utils';
import Card from '../CardV2';
import {useTheme} from 'src/Theme/useTheme';

const FormBody = ({handleKeyboard = true, withScroll = true, withPagePadding = true, withBottomPadding = true, ...props}: {
  children: *,
  handleKeyboard?: boolean,
  backgroundColor?: string,
  withHeaderOffset?: boolean,
  withPagePadding?: boolean,
  withScroll?: boolean,
  withBottomPadding?: boolean,
  containerStyle?: *,
  handlebackgroundColor?: boolean,
}): * => {
  if (handleKeyboard === true) {
    const {AppStylesV2} = useTheme();
    return (
      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.63d3e3a9-97ab-4cb9-a372-bdd15cd648b1'
        )}
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        keyboardVerticalOffset={
          props.withHeaderOffset === true
            ? Util.Functions.GetDeviceDimensions().height -
              AppStylesV2.header_height
            : 0
        }>
        <ScrollView
          {...getTestId('ScrollView.cdd67778-e118-4702-a69d-5f59165c8ad1')}
          style={{
            // height: 100,
            backgroundColor:
              props.handlebackgroundColor === true
                ? AppStylesV2.background_default
                : props.backgroundColor || AppStylesV2.background_light,
          }}
          contentContainerStyle={[
            {
              paddingHorizontal: withPagePadding
                ? AppStylesV2.page_padding
                : 0,
              paddingBottom: withBottomPadding ? 100 : 0,
            },
            props.containerStyle,
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {props.handlebackgroundColor === true ? (
            <Card>{props.children}</Card>
          ) : (
            props.children
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    );
  } else {
    const {AppStylesV2} = useTheme();

    return (
      <ScrollView
        {...getTestId('ScrollView.a2e4b2f2-843e-4d77-8cca-e3a460160302')}
        scrollEnabled={withScroll}
        style={{
          // height: 100,
          backgroundColor:
            props.handlebackgroundColor === true
              ? AppStylesV2.background_default
              : props.backgroundColor || AppStylesV2.background_light,
        }}
        contentContainerStyle={[
          {
            paddingHorizontal: withPagePadding
              ? AppStylesV2.page_padding
              : 0,
          },
          props.containerStyle,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        {props.handlebackgroundColor === true ? (
          <Card>{props.children}</Card>
        ) : (
          props.children
        )}
      </ScrollView>
    );
  }
};
export default FormBody;
