import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import Icon from 'src/components/IconsV2';
import Text from 'src/components/TextV2';
import {SharedStyles} from './_sharedStyle';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  color: string,
  message: string,
  icon: string,
}
export const BottomHint = ({message = 'Please enter mobile number in 05-XXXXXXX format', ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const SharedStyle = useStyle(SharedStyles);

  return (
    <View
      {...getTestId('View.2387dca3-ed94-4bf4-bf06-fae4e4ed7b6d')}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
      }}>
      <Icon
        {...getTestId('Icon.bd300346-e08d-4b1e-a458-81409c691a44')}
        name={props.icon}
        fill={props.color || AppStylesV2.content_paragraph}
        height={15}
        width={15}
        style={{marginTop: 5}}
      />
      <Text
        {...getTestId('Text.445a98db-944b-4653-b88d-250d1f4d6244')}
        size={'12'}
        weight={'light'}
        color={props.color || AppStylesV2.content_paragraph}
        style={{...SharedStyle.errorMessage, flex: 1}}>
        {message}
      </Text>
    </View>
  );
};
