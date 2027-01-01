//@flow

import type {Node} from 'react';
import React, {useContext, useMemo, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {KeyboardAvoidingView, StyleSheet, View} from 'react-native';
import {useSelector} from 'react-redux';
import {CheckBoxV2} from '../../../../components/CheckboxV2';
import IconsV2 from '../../../../components/IconsV2';
import {TextInputField} from '../../../../components/InputFieldsV2';
import Text from '../../../../components/TextV2/TextV2';
import {PageSpace} from 'urpay/components';
import {getUserEmail} from 'urpay/redux/redux.selectors';
import getTestId from 'urpay/utils/getTestId';
import {CircularProgress} from '../../../../components/CircularProgress';
import {adjustStepsForSGV, getStepperContent} from '../../utils';
import type {EmkanContext} from '../../types';
import {MultiStepFlowContextV2} from '../../../../components/MultiStepFlowV2/multiStepFlowV2';
import Animated, {Easing, FadeIn} from 'react-native-reanimated';
import Const from '../../constant';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  stepNumber: number,
  isSGV: boolean,
  applicationId: string,
};

export const ApplicationStepper = ({
  stepNumber,
  isSGV,
  applicationId,
}: Props): Node => {
  const NUMBER_OF_STEPS_LIMIT = useMemo(
    () => adjustStepsForSGV(isSGV, !!applicationId).REVIEW_APPLICATION,
    [isSGV, !!applicationId]
  );

  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const stepperContent = useMemo(
    () => getStepperContent(stepNumber, isSGV),
    [stepNumber, isSGV]
  );

  const {t} = useTranslation();

  if (stepNumber + 1 > Number(NUMBER_OF_STEPS_LIMIT) || !!applicationId) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View
        {...getTestId('View.027b7fa9-f9da-40ba-aeeb-3620a6aab59f')}
        style={styles.row}>
        <Text
          {...getTestId('Text.a1f545c4-52a9-4cd0-b7d7-207347b24579')}
          size="24"
          weight="regular"
          color={AppStylesV2.dark}>
          {t(stepperContent.title)}
        </Text>
        <View
          {...getTestId('View.e613bf52-4439-400d-8b01-9e13a493ae9d')}
          style={styles.stepperContainer}>
          <Text
            {...getTestId('Text.82c7867c-7a81-4164-a03e-6e38ed921892')}
            size="14"
            weight="light"
            color={AppStylesV2.dark}
            style={styles.stepperText}>
            {t(stepperContent.hint)}
          </Text>

          {stepNumber + 1 === NUMBER_OF_STEPS_LIMIT ? (
            <Animated.View entering={FadeIn.duration(800).easing(Easing.ease)}>
              <IconsV2 name="stageCircle" width={32} height={32} />
            </Animated.View>
          ) : (
            <CircularProgress
              {...getTestId(
                'CircularProgress.26e94929-dc33-4df0-9bee-c76382ee0043'
              )}
              stepNo={stepNumber + 1}
              numOfSteps={NUMBER_OF_STEPS_LIMIT}
            />
          )}
        </View>
      </View>
      <Text
        {...getTestId('Text.a1f545c4-52a9-4cd0-b7d7-207347b24579')}
        size="14"
        weight="regular"
        color={AppStylesV2.content_paragraph}>
        {t(stepperContent.description)}
      </Text>
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    stepperText: {marginHorizontal: 10},
    stepperContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    container: {gap: 10},
  });
