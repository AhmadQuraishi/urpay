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
import {basePage, questionThree} from '../style';
import {SurveyTemplate} from '../../../api/survey.types';
import {MonthlyQuestionThree} from './surveys/monthly/questionThree';
import {InternationalQuestionThree} from './surveys/international/questionThree';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

export const QuestionThree = (props) => {
  const {AppStylesV2} = useTheme();
  const basePages = useStyle(basePage);
  const questionThreeStyle = useStyle(questionThree);

  const {t} = useTranslation();

  const context = useContext(MultiStepFlowContext);

  const Question = () => {
    switch (context.surveyData.templateId) {
      case SurveyTemplate.NPS_MONTHLY:
        return (
          <MonthlyQuestionThree
            {...getTestId(
              'MonthlyQuestionThree.66e36070-e5df-4108-b39b-e80c3e3ce0cd'
            )}
          />
        );

      case SurveyTemplate.CSAT_MONEY_GRAM:
      case SurveyTemplate.CSAT_W2W:
      case SurveyTemplate.CSAT_CARD_PAYMENT:
      case SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT:
      case SurveyTemplate.CSAT_FOOD_PICKUP:
        return (
          <InternationalQuestionThree
            {...getTestId(
              'InternationalQuestionThree.4954c7c3-ade8-4f48-8a61-f8f1ba376972'
            )}
          />
        );
    }
  };

  const nextAction = () => {
    switch (context.surveyData.templateId) {
      case SurveyTemplate.NPS_MONTHLY:
        return () => {
          context.saveSurvey();
        };

      case SurveyTemplate.CSAT_MONEY_GRAM:
      case SurveyTemplate.CSAT_W2W:
      case SurveyTemplate.CSAT_CARD_PAYMENT:
      case SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT:
      case SurveyTemplate.CSAT_FOOD_PICKUP:
        return () => {
          if (
            ['extremely_difficult', 'difficult'].includes(
              context.surveyData.answer3
            )
          ) {
            context.setActiveStep(ModalSteps.QuestionFour);
          } else {
            context.saveSurvey();
          }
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
        'TouchableWithoutFeedback.e524cf3e-6347-4148-9529-dbe0114e5895'
      )}
      onPress={Keyboard.dismiss}
      accessible={false}>
      <View
        {...getTestId('View.c0698d15-f8ec-48f4-a651-c12cb1a5dd8b')}
        withScroll={true}
        bgColor={AppStylesV2.background_light}
        style={basePages.container}>
        <SliderModalTitle
          {...getTestId(
            'SliderModalTitle.b29b7b55-56f7-4807-9c72-3729b7bc0eb9'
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
                answer3: undefined,
              });
            },
          }}
        />

        <View {...getTestId('View.7e5eb0df-444f-4c94-94b5-83cce9f23a2e')}>
          <Text
            {...getTestId('Text.ac91eb77-361b-4da4-b720-3c88194cee0b')}
            size={6}
            style={questionThreeStyle.question}>
            {t(
              isQattaSurvey
                ? 'Qatta.SurveyQ4.Question'
                : `survey.${context.surveyData.templateId}.q3.question`
            )}
          </Text>

          <View
            {...getTestId('View.3bf8a71d-ede4-4b28-bf37-409ea37df477')}
            style={questionThreeStyle.container}>
            {Question()}
          </View>
        </View>

        <View
          {...getTestId('View.77ec80a5-ef0a-4ef5-9c6d-48c1658aff2c')}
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
