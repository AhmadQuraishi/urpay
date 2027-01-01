
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useContext} from 'react';

import {View} from 'react-native';
import Text from '../../../../../components/Text';
import {questionThree} from './style';
import {useTranslation} from 'react-i18next';
import type {SurveyModalContextType} from '../../../index';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import Button from '../../../../../components/ButtonV2';
import { SurveyTemplate } from '../../../../../api/survey.types';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

export const InternationalQuestionThree = () => {

  const { AppStylesV2 } = useTheme()
  const questionThreeStyle = useStyle(questionThree)
  const {t} = useTranslation();
  const context: SurveyModalContextType = useContext(MultiStepFlowContext);

  const isQattaSurvey = React.useMemo(
    () =>
      context.surveyData.templateId ===
      SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT,
    [context.surveyData.templateId],
  );

  const options = [
    {
      value: 'extremely_difficult',
      label: t(isQattaSurvey ? 'Qatta.SurveyQ4.Answer1' : `survey.extremelyDifficult`),
    },
    {
      value: 'difficult',
      label: t(isQattaSurvey ? 'Qatta.SurveyQ4.Answer2' : `survey.difficult`),
    },
    {
      value: 'neutral',
      label: t(isQattaSurvey ? 'Qatta.SurveyQ4.Answer3' : `survey.neutral`),
    },
    {
      value: 'easy',
      label: t(isQattaSurvey ? 'Qatta.SurveyQ4.Answer4' : `survey.easy`),
    },
    {
      value: 'extremely_easy',
      label: t(isQattaSurvey ? 'Qatta.SurveyQ4.Answer5' : `survey.extremelyEasy`),
    },
  ];
  return (
    <View
{...getTestId('View.df714898-1185-4b3b-9f06-8d5adf91d026')}
 style={questionThreeStyle.optionsContainer}>
      {options.map((v, i) => (
        <View
        key={`view_${i}`}
{...getTestId('View.3024bed3-edde-44cd-937b-82d0447a9c34.'+i)}
>
          <Button
          index={i}
            label={`${i + 1}`}
            style={questionThreeStyle.optionButton(v.value, context)}
            disabled={context.surveyData.answer3 == v.value }
            fontStyle={{
              color: context.surveyData.answer3 == v.value ? AppStylesV2.content_inverted : AppStylesV2.content_heading,
            }}
            action={() => {
              context.updateContextData({
                answer3: v.value,
              });
            }}
          />
          <Text

{...getTestId('Text.089ebddb-ddc5-4d55-b471-fe225d4f9e07.'+i)}
            style={questionThreeStyle.optionText(i, options.length)}
            color={AppStylesV2.content_paragraph}>
            {v.label}
          </Text>
        </View>
      ))}
    </View>
  ); //2234607139
};
