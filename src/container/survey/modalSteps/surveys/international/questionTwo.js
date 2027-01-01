
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useContext} from 'react';
import {questionTwo} from './style';
import {useTranslation} from 'react-i18next';
import type {SurveyModalContextType} from '../../../index';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import TextInputField from '../../../../../components/inputFields/TextInputField';
import { SurveyTemplate } from '../../../../../api/survey.types';
import { useStyle } from 'src/Theme/useStyle';

export const InternationalQuestionTwo = () => {

  const questionTwoStyle = useStyle(questionTwo)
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

{...getTestId('TextInputField.92e7dec3-2c4e-458c-828d-390d66a27a15')}
      multiline={true}
      numberOfLines={5}
      labelStyle={questionTwoStyle.labelStyle}
      onChange={(v) =>
        context.updateContextData({
          answer2: v,
        })
      }
      value={context.surveyData.answer2}
      inputFieldStyle={questionTwoStyle.fieldStyle}
      placeholder={t(isQattaSurvey ? 'Qatta.SurveyQ7.Placeholder' : `survey.${context.surveyData.templateId}.q2.placeholder`)}
      maxLength={60}
      showMaxLength={true}
      type={'text'}
    />
  );
};
