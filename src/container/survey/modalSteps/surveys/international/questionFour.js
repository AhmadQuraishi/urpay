
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useContext} from 'react';
import {questionFour} from './style';
import {useTranslation} from 'react-i18next';
import type {SurveyModalContextType} from '../../../index';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import TextInputField from '../../../../../components/inputFields/TextInputField';
import { SurveyTemplate } from '../../../../../api/survey.types';
import { useStyle } from 'src/Theme/useStyle';

export const InternationalQuestionFour = () => {

  const questionFourStyle = useStyle(questionFour)
  const {t} = useTranslation();
  const context: SurveyModalContextType = useContext(MultiStepFlowContext);

  const isQattaSurvey = React.useMemo(
    () =>
      context.surveyData.templateId ===
      SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT,
    [context.surveyData.templateId],
  );

  return (
    <TextInputField

{...getTestId('TextInputField.9bf68ab8-7448-4d32-ae8b-b1f7883b6d27')}
      multiline={true}
      numberOfLines={5}
      labelStyle={questionFourStyle.labelStyle}
      onChange={(v) =>
        context.updateContextData({
          answer4: v,
        })
      }
      value={context.surveyData.answer4}
      inputFieldStyle={questionFourStyle.fieldStyle}
      placeholder={t(isQattaSurvey ? 'Qatta.SurveyQ7.Placeholder' : `survey.${context.surveyData.templateId}.q4.placeholder`)}
      maxLength={60}
      showMaxLength={true}
      type={'text'}
    />
  );
};
