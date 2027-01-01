//@flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useContext, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {SliderModalTitle} from '../../../components/SliderModalV2/sliderModalV2';
import {ModalSteps} from '../index';
import {MultiStepFlowContext} from '../../../components/MultiStepFlow/multiStepFlow';
import Button from '../../../components/ButtonV2';
import {basePage} from '../style';
import {SurveyTemplate} from '../../../api/survey.types';
import {MonthlyQuestionOne} from './surveys/monthly/questionOne';
import {InternationalQuestionOne} from './surveys/international/questionOne';
import type {SurveyModalContextType} from '../index';
import {useStyle} from 'src/Theme/useStyle';

export const QuestionOne = (): React.Node => {
  const basePages = useStyle(basePage);
  const {t} = useTranslation();

  const context = useContext<SurveyModalContextType>(MultiStepFlowContext);

  const Question = () => {
    switch (context.surveyData.templateId) {
      case SurveyTemplate.NPS_MONTHLY:
        return (
          <MonthlyQuestionOne
            {...getTestId(
              'MonthlyQuestionOne.33c7a318-aac3-4a7b-a0ab-5a85928c62e3'
            )}
          />
        );

      case SurveyTemplate.CSAT_MONEY_GRAM:
      case SurveyTemplate.CSAT_W2W:
      case SurveyTemplate.CSAT_CARD_PAYMENT:
      case SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT:
      case SurveyTemplate.CSAT_FOOD_PICKUP:
        return (
          <InternationalQuestionOne
            {...getTestId(
              'InternationalQuestionOne.249b994e-ae77-4d2c-b221-8e5569e6efda'
            )}
          />
        );
    }
  };

  const nextAction = () => {
    switch (context.surveyData.templateId) {
      case SurveyTemplate.NPS_MONTHLY:
        return () => {
          context.setActiveStep(ModalSteps.QuestionTwo);
        };

      case SurveyTemplate.CSAT_MONEY_GRAM:
      case SurveyTemplate.CSAT_W2W:
      case SurveyTemplate.CSAT_CARD_PAYMENT:
      case SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT:
      case SurveyTemplate.CSAT_FOOD_PICKUP:
        return () => {
          if (
            ['extremely_dissatisfied', 'dissatisfied'].includes(
              context.surveyData.answer1
            )
          ) {
            context.setActiveStep(ModalSteps.QuestionTwo);
          } else {
            context.setActiveStep(ModalSteps.QuestionThree);
          }
        };
    }
  };

  const isQattaSurvey = useMemo(
    () =>
      context.surveyData.templateId ===
      SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT,
    [context.surveyData.templateId]
  );

  return (
    <View
      {...getTestId('View.04b56237-4c3e-44a9-97ef-feebfe94efbc')}
      style={basePages.container}>
      <SliderModalTitle
        {...getTestId('SliderModalTitle.d39daee3-1c01-4f7b-af7c-3d09a9a086b9')}
        title={t(
          isQattaSurvey
            ? 'Qatta.SurveyQ2.Title'
            : `survey.${context.surveyData.templateId}.title`
        )}
        subTitle={t(
          isQattaSurvey
            ? 'Qatta.SurveyQ2.Description'
            : `survey.${context.surveyData.templateId}.subtitle`
        )}
      />

      {Question()}

      <View
        {...getTestId('View.09337519-7f8d-4342-a697-fbb704e7ad0c')}
        style={basePages.footerButtonsContainer}>
        <Button
          type={'primary'}
          disabled={!context.surveyData.answer1}
          label={t(
            isQattaSurvey ? 'Qatta.SurveyQ2.PrimaryButton' : 'survey.next'
          )}
          action={nextAction()}
        />
        <Button
          type={'tertiary'}
          label={t(
            isQattaSurvey ? 'Qatta.SurveyQ2.SecondaryButton' : 'survey.skip'
          )}
          action={context.skipSurvey}
        />
      </View>
    </View>
  );
};
