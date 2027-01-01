// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { View } from 'react-native';
import Text from '../TextV2';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import Icon from '../../components/Icons';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  numOfSteps: number,
  stepNo: number,
  text?: string,
  fillIcon?: string,
  fillColor?: string,
  unfilledColor?: string,
  IconColor?: string,
  size?: number,
  isLastStep?: boolean,
};
export const CircularProgress = ({
  numOfSteps,
  stepNo,
  text,
  fillIcon = 'LastStepFlag',
  fillColor,
  unfilledColor,
  IconColor,
  size = 32,
  isLastStep,
}: Props) => {
  const { AppStylesV2 } = useTheme();
  const [full, setFull] = React.useState(false);
  const step = (stepNo / numOfSteps) * 100;

  const animationComplete = () => {
    if (stepNo === numOfSteps) {
      setFull(true);
    }
  };

  return (
    <View
      {...getTestId('View.0337b2e5-b3ea-4efd-8e52-7e876e7b3e93.' + numOfSteps)}
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {text && (
        <Text
          {...getTestId(
            'Text.a6b6a31e-d1cd-4167-9a0f-349a2a7f4cd5.' + numOfSteps
          )}
          color={AppStylesV2.content_paragraph}
          size={'12'}
          style={{ marginRight: 10 }}
        >
          {text}
        </Text>
      )}
      {full || isLastStep ? (
        <View
          {...getTestId(
            'View.ea798046-defc-4cdf-99b4-83b84210c382.' + numOfSteps
          )}
          style={{
            backgroundColor: AppStylesV2.primary,
            width: size,
            height: size,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: size / 2,
          }}
        >
          <Icon
            {...getTestId(
              'Icon.82be5de4-b12e-4074-b904-daa3a90a80fc.' + numOfSteps
            )}
            name={fillIcon}
            fill={IconColor ?? AppStylesV2.content_inverted}
            height={size / 2}
            width={size / 2}
          />
        </View>
      ) : (
        <AnimatedCircularProgress
          {...getTestId(
            'AnimatedCircularProgress.8ff615c7-2a96-4202-a1b1-4f15fb71c73a.' +
              numOfSteps
          )}
          size={size}
          width={2.5}
          fill={step}
          rotation={360}
          tintColor={AppStylesV2.content_action}
          backgroundColor={AppStylesV2.content_disabled}
        />
      )}
    </View>
  );
};
