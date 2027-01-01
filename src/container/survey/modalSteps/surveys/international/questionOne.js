import * as React from 'react';
import {useContext} from 'react';

import {TouchableOpacity, View} from 'react-native';
import Text from '../../../../../components/Text';
import {questionOne} from './style';
import {useTranslation} from 'react-i18next';
import Icon from '../../../../../components/Icons';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import {SurveyTemplate} from '../../../../../api/survey.types';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

export const InternationalQuestionOne = () => {
  const {AppStylesV2} = useTheme();
  const questionOneStyle = useStyle(questionOne);
  const {t} = useTranslation();
  const context = useContext(MultiStepFlowContext);

  const isQattaSurvey = React.useMemo(
    () =>
      context.surveyData.templateId ===
      SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT,
    [context.surveyData.templateId]
  );

  const options = [
    {
      value: 'extremely_dissatisfied',
      icon: 'ExtremelyDissatisfied',
      selectedIcon: 'ExtremelyDissatisfiedSelected',
      label: t(
        isQattaSurvey
          ? 'Qatta.SurveyQ2.Answer3'
          : 'survey.extremelyDissatisfied'
      ),
    },
    {
      value: 'dissatisfied',
      icon: 'Dissatisfied',
      selectedIcon: 'DissatisfiedSelected',
    },
    {
      value: 'neutral',
      icon: 'Neutral',
      selectedIcon: 'NeutralSelected',
      label: t(isQattaSurvey ? 'Qatta.SurveyQ2.Answer2' : 'survey.neutral'),
    },
    {
      value: 'satisfied',
      icon: 'Satisfied',
      selectedIcon: 'SatisfiedSelected',
    },
    {
      value: 'extremely_satisfied',
      icon: 'ExtremelySatisfied',
      selectedIcon: 'ExtremelySatisfiedSelected',
      label: t(
        isQattaSurvey ? 'Qatta.SurveyQ2.Answer1' : 'survey.extremelySatisfied'
      ),
    },
  ];

  return (
    <View>
      <Text size={6} style={questionOneStyle.question}>
        {t(
          isQattaSurvey
            ? 'Qatta.SurveyQ2.Question'
            : `survey.${context.surveyData.templateId}.q1.question`
        )}
      </Text>

      <View style={questionOneStyle.optionsContainer}>
        {options.map((v, i) => {
          return (
            <TouchableOpacity
              {...getTestId(`TouchableOpacity.questionOne.${i}`)}
              onPress={() => {
                context.updateContextData({
                  answer1: v.value,
                });
              }}
              style={questionOneStyle.mgOptionContainer}>
              <Icon
                name={
                  v.value === context.surveyData.answer1
                    ? v.selectedIcon
                    : v.icon
                }
                width={50}
                height={50}
                fill={AppStylesV2.content_inverted}
              />
              <Text
                style={questionOneStyle.optionText(i, options.length)}
                color={AppStylesV2.content_paragraph}>
                {v.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
