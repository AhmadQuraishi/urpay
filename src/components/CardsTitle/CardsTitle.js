
import getTestId from 'urpay/utils/getTestId';
import React from 'react';

import {View, TextStyle} from 'react-native';
import TextV2 from '../TextV2';
import { useTheme } from 'src/Theme/useTheme';

type props = {
  title: string,
  message: string,
  style: {},
  titleTextAlign: string,
  textStyle?: TextStyle,
  messageStyle?: TextStyle,
  messageFontSize?: number,
  titleFontSize?: number,
};

function CardsTitle(props: props) {
 const {AppStylesV2} = useTheme()

  return (
    <View

{...getTestId('View.41cc324d-216c-4c72-aaab-31bf3e9d00b7')}
      style={[
        {
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 20,
        },
        props.style,
      ]}>
      <TextV2

{...getTestId('TextV2.1dd0e2f0-bf7c-4cac-a9e2-74e4d5ca8dd6')}
        size={24}
        weight={'regular'}
        color={AppStylesV2.content_heading}
        style={[
          {marginTop: 10},
          props.titleTextAlign && {textAlign: props.titleTextAlign},
          props?.textStyle,
        ]}>
        {props.title}
      </TextV2>
      {props.message ? (
        <TextV2

{...getTestId('TextV2.8012e618-a272-4604-a049-c96d791fd8cb')}
          size={props?.messageFontSize ?? 16}
          weight={'light'}
          color={AppStylesV2.content_body}
          style={[
            {
              textAlign: 'center',
              marginTop: 15,
            },
            props?.messageStyle,
          ]}>
          {props.message}
        </TextV2>
      ) : null}
    </View>
  );
}

export default CardsTitle;
