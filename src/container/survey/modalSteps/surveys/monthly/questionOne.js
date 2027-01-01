import * as React from 'react';
import {useContext} from 'react';

import {View} from 'react-native';
import Text from '../../../../../components/Text';
import {questionOne} from '../../../style';
import {useTranslation} from 'react-i18next';
import type {SurveyModalContextType} from '../../../index';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import getTestId from 'urpay/utils/getTestId';
import Button from 'src/components/ButtonV2';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

export const MonthlyQuestionOne = () => {

  const  { AppStylesV2 } = useTheme()
  const questionOneStyle = useStyle(questionOne)

  const {t} = useTranslation();
  const context: SurveyModalContextType = useContext(MultiStepFlowContext);

  const options = [...new Array(11)].map((v, i) => Number(i).toString());

  return (
    <View>
      <Text size={6} style={questionOneStyle.question}>
        {t(`survey.${context.surveyData.templateId}.q1.question`)}
      </Text>

      <View style={questionOneStyle.optionsContainer(context.surveyData.templateId)}>
        {options.map((v, index) => {
          const color = context.surveyData.answer1 === v ? AppStylesV2.button_primary : AppStylesV2.content_heading;

          return (
            <Button
            index={index}
              key={`Button-MonthlyQuestionOne-${index}`}
              label={v}
              type='tertiary'
              style={questionOneStyle.optionButton(v, context)}
              fontStyle={{color: color}}
              containerStyle={{flex :1}}
              action={() => {
                context.updateContextData({answer1: v});
              }}
            />
          );
        })}
      </View>
      <View style={questionOneStyle.limitsContainer}>
        <Text {...getTestId("q1.lowerLimit")} color={AppStylesV2.content_paragraph}>
          {t(`survey.${context.surveyData.templateId}.q1.lowerLimit`)}
        </Text>
        <Text {...getTestId("q1.upperLimit")} color={AppStylesV2.content_paragraph}>
          {t(`survey.${context.surveyData.templateId}.q1.upperLimit`)}
        </Text>
      </View>
    </View>
  );
};
