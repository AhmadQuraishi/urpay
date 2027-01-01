// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import styles from './style';
import Text from '../TextV2';
import {CircularProgress} from '../CircularProgress';
import {ViewStyle} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  title: string,
  subTitle?: string,
  withCircularProgress?: {
    stepNo: number,
    text?: string,
    numOfSteps: number,
  },
  containerStyle?: ViewStyle,
  subTitleAlignment?: 'center' | 'left' | 'right',
  isLastStep?:boolean
};

export const HeaderWithSteps = (props: Props) => {
  const style = useStyle(styles);
  return (
    <View
      {...getTestId('View.e97c851c-f822-49ac-a9ba-3d606093bcb4')}
      style={[style.textContainer, props.containerStyle]}>
      <View
        {...getTestId('View.70f1280c-f7a6-45b4-8225-46c2c6370ff9')}
        style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <Text
          {...getTestId('Text.ae1bcb9a-913f-45ca-853b-a44d7495d52c')}
          size={'24'}
          weight={'regular'}>
          {props.title}
        </Text>
        {props.withCircularProgress?.stepNo ? (
          <CircularProgress
            {...getTestId(
              'CircularProgress.451c24dd-eeae-441c-870f-b79dd15022a5'
            )}
            text={props.withCircularProgress?.text}
            numOfSteps={props.withCircularProgress?.numOfSteps}
            stepNo={props.withCircularProgress?.stepNo}
            isLastStep={props.isLastStep}
          />
        ) : null}
      </View>
      <Text
        {...getTestId('Text.29d84e54-1974-4c6a-b289-4c7c05bd1253')}
        size={'14'}
        weight={'light'}
        align={props.subTitleAlignment}
        style={[style.message]}>
        {props.subTitle}
      </Text>
    </View>
  );
};
