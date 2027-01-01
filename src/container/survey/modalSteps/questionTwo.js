import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useContext} from 'react';
import {useTranslation} from 'react-i18next';
import {Keyboard, TouchableWithoutFeedback, View} from 'react-native';
import {SliderModalTitle} from '../../../components/SliderModalV2/sliderModalV2';
import {ModalSteps} from '../index';
import {MultiStepFlowContext} from '../../../components/MultiStepFlow/multiStepFlow';
import Text from '../../../components/Text';
import Button from '../../../components/ButtonV2';
import {basePage, questionTwo} from '../style';
import {SurveyTemplate} from '../../../api/survey.types';
import {MonthlyQuestionTwo} from './surveys/monthly/questionTwo';
import {InternationalQuestionTwo} from './surveys/international/questionTwo';
import {useStyle} from 'src/Theme/useStyle';
import {AppStylesV2} from 'src/AppV2.style';

export const QuestionTwo = (props) => {
  const basePages = useStyle(basePage);
  const questionTwoStyle = useStyle(questionTwo);
  const {t} = useTranslation();
  const context = useContext(MultiStepFlowContext);

  const Question = () => {
    switch (context.surveyData.templateId) {
      case SurveyTemplate.NPS_MONTHLY:
        return (
          <MonthlyQuestionTwo
            {...getTestId(
              'MonthlyQuestionTwo.0833dfa5-b9d1-4719-91c0-ced68e04371a'
            )}
          />
        );
      case SurveyTemplate.CSAT_MONEY_GRAM:
      case SurveyTemplate.CSAT_W2W:
      case SurveyTemplate.CSAT_CARD_PAYMENT:
      case SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT:
      case SurveyTemplate.CSAT_FOOD_PICKUP:
        return (
          <InternationalQuestionTwo
            {...getTestId(
              'InternationalQuestionTwo.41875d02-ad16-4070-878a-24ab4780de99'
            )}
          />
        );
    }
  };

  const nextAction = () => {
    switch (context.surveyData.templateId) {
      case SurveyTemplate.NPS_MONTHLY:
      case SurveyTemplate.CSAT_MONEY_GRAM:
      case SurveyTemplate.CSAT_W2W:
      case SurveyTemplate.CSAT_CARD_PAYMENT:
      case SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT:
      case SurveyTemplate.CSAT_FOOD_PICKUP:
        return () => {
          context.saveSurvey();
        };
    }
  };

  const isQattaSurvey = React.useMemo(
    () =>
      context.surveyData.templateId ===
      SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT,
    [context.surveyData.templateId]
  );

  return (
    <TouchableWithoutFeedback
      {...getTestId(
        'TouchableWithoutFeedback.6e3eb040-cad0-40d1-901f-d927076dda30'
      )}
      onPress={Keyboard.dismiss}
      accessible={false}>
      <View
        {...getTestId('View.e1e90d20-6b7a-401c-b56a-77062b5a5797')}
        withScroll={false}
        style={basePages.container}>
        <SliderModalTitle
          {...getTestId(
            'SliderModalTitle.7cf155a8-9842-40e1-9fc2-b06e1614c46e'
          )}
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
          icon={{
            name: 'Back',
            onPress: () => {
              context.setActiveStep(ModalSteps.QuestionOne);
              context.updateContextData({
                answer2: undefined,
                answer2Other: undefined,
              });
            },
          }}
        />

        <View {...getTestId('View.e69f747b-fe7d-421e-abf2-25065d75938f')}>
          <Text
            {...getTestId('Text.c8feff29-2d02-4b38-8987-713092cac81f')}
            size={6}
            color={AppStylesV2.content_heading}>
            {t(
              isQattaSurvey
                ? 'Qatta.SurveyQ7.Question'
                : `survey.${context.surveyData.templateId}.q2.question`
            )}
          </Text>

          <View
            {...getTestId('View.ff4f0c9c-f14f-4eaf-848c-3854efd9e8f2')}
            style={questionTwoStyle.container}>
            {Question()}
          </View>
        </View>

        <View
          {...getTestId('View.65b740e6-d8a3-4164-b95b-38613896e26c')}
          style={basePages.footerButtonsContainer}>
          <Button
            type={'primary'}
            label={t(
              isQattaSurvey ? 'Qatta.SurveyQ2.PrimaryButton' : 'survey.submit'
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
    </TouchableWithoutFeedback>
  );
};
