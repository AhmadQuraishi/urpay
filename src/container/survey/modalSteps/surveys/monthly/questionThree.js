
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useContext} from 'react';
import {questionThree} from '../../../style';
import {useTranslation} from 'react-i18next';
import type {SurveyModalContextType} from '../../../index';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import TextInputField from '../../../../../components/inputFields/TextInputField';
import { useStyle } from 'src/Theme/useStyle';

export const MonthlyQuestionThree = () => {
  
  const questionThreeStyle = useStyle(questionThree)
  const {t} = useTranslation();

  const context: SurveyModalContextType = useContext(MultiStepFlowContext);

  return (
    <TextInputField

{...getTestId('TextInputField.f6640f4d-0f95-42e9-8f53-d71824db0af8')}
      multiline={true}
      numberOfLines={5}
      labelStyle={questionThreeStyle.labelStyle}
      onChange={(v) =>
        context.updateContextData({
          answer3: v,
        })
      }
      value={context.surveyData.answer3}
      inputFieldStyle={questionThreeStyle.fieldStyle}
      placeholder={t('survey.optional')}
      maxLength={60}
      showMaxLength={true}
      type={'text'}
    />
  );
};
