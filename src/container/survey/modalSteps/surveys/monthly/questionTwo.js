
import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useContext} from 'react';
import {questionTwo} from '../../../style';
import {useTranslation} from 'react-i18next';
import type {SurveyModalContextType} from '../../../index';
import {MultiStepFlowContext} from '../../../../../components/MultiStepFlow/multiStepFlow';
import {SelectInput} from '../../../../../components/inputFields/SelectInput';
import TextInputField from '../../../../../components/inputFields/TextInputField';
import { useStyle } from 'src/Theme/useStyle';

export const MonthlyQuestionTwo = () => {

  const questionTwoStyle = useStyle(questionTwo)
  const {t} = useTranslation();

  const context: SurveyModalContextType = useContext(MultiStepFlowContext);

  const separator = '****';

  const options = [
    {
      value: 'Urpay card not working properly',
      label: t(
        `survey.${context.surveyData.templateId}.q2.options.cardNotWorking`,
      ),
    },
    {
      value: 'International transfer issues',
      label: t(
        `survey.${context.surveyData.templateId}.q2.options.interTransferIssues`,
      ),
    },
    {
      value: 'Urpay app not working properly',
      label: t(
        `survey.${context.surveyData.templateId}.q2.options.appNotWorking`,
      ),
    },
    {
      value: 'Prices & Fees are too high',
      label: t(
        `survey.${context.surveyData.templateId}.q2.options.feesTooHigh`,
      ),
    },
    {
      value: 'Other',
      label: t(`survey.${context.surveyData.templateId}.q2.options.other`),
    },
  ];

  return (
    <>
      <SelectInput

{...getTestId('SelectInput.80dc5db1-16b8-4eb3-aec8-596fedc63a4e')}
        onValueChange={(v) => {
          let vals = context.surveyData.answer2?.split(separator) ?? [];
          vals[0] = v;
          context.updateContextData({
            answer2: vals.join(separator),
            answer2Other: undefined,
          });
        }}
        hidePleaseSelect={true}
        serchPlaceholder={''}
        onCancel={() => {}}
        name={'q2'}
        options={options}
        selectedValue={context.surveyData.answer2?.split(separator)[0]}
      />

      {/*{context.surveyData.answer2?.split(separator)[0] == 'Other' ?*/}
      {/*    <TextInputField*/}
      {/*        label={t(`survey.specify`)}*/}
      {/*        name={'reason'}*/}
      {/*        multiline={true}*/}
      {/*        numberOfLines={5}*/}
      {/*        labelStyle={questionTwoStyle.otherLabelStyle}*/}
      {/*        onChange={v => context.updateContextData({*/}
      {/*            answer2Other: v*/}
      {/*        })}*/}
      {/*        value={context.surveyData.answer2Other}*/}
      {/*        inputFieldStyle={questionTwoStyle.otherFieldStyle}*/}
      {/*        placeholder={t(`survey.optional`)}*/}
      {/*        maxLength={60}*/}
      {/*        showMaxLength={true}*/}
      {/*        type={'text'}/>*/}
      {/*    : null}*/}

      <TextInputField

{...getTestId('TextInputField.23514b41-3f0d-4082-aea0-c2fdce705bb4')}
        label={t('survey.specify')}
        name={'reason'}
        multiline={true}
        numberOfLines={5}
        labelStyle={questionTwoStyle.otherLabelStyle}
        onChange={(v) => {
          let vals = context.surveyData.answer2?.split(separator) ?? [];
          vals[1] = v;
          context.updateContextData({
            answer2: vals.join(separator),
          });
        }}
        value={context.surveyData.answer2?.split(separator)[1]}
        inputFieldStyle={questionTwoStyle.otherFieldStyle}
        placeholder={t('survey.optional')}
        maxLength={60}
        showMaxLength={true}
        type={'text'}
      />
    </>
  );
};
