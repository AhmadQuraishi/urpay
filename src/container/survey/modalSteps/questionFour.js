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
import {basePage, questionFour} from '../style';
import {SurveyTemplate} from '../../../api/survey.types';
import {InternationalQuestionFour} from './surveys/international/questionFour';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

export const QuestionFour = (props) => {
  const {AppStylesV2} = useTheme();
  const basePages = useStyle(basePage);
  const {t} = useTranslation();

  const context = useContext(MultiStepFlowContext);

  const Question = () => {
    switch (context.surveyData.templateId) {
      case SurveyTemplate.NPS_MONTHLY:
        return null;

      case SurveyTemplate.CSAT_MONEY_GRAM:
      case SurveyTemplate.CSAT_W2W:
      case SurveyTemplate.CSAT_CARD_PAYMENT:
      case SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT:
      case SurveyTemplate.CSAT_FOOD_PICKUP:
        return (
          <InternationalQuestionFour
            {...getTestId(
              'InternationalQuestionFour.b7bb2f50-9601-43ec-a179-4173b22a41b6'
            )}
          />
        );
    }
  };

  const nextAction = () => {
    switch (context.surveyData.templateId) {
      case SurveyTemplate.NPS_MONTHLY:
        return () => {};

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
        'TouchableWithoutFeedback.0916d9a0-397a-43e5-aa22-a838478caa90'
      )}
      onPress={Keyboard.dismiss}
      accessible={false}>
      <View
        {...getTestId('View.ebdfbf36-c210-4a39-a255-86c3526156bc')}
        withScroll={true}
        bgColor={AppStylesV2.background_light}
        style={basePages.container}>
        <SliderModalTitle
          {...getTestId(
            'SliderModalTitle.7caebcd5-3d5b-48a0-aab1-adc5eb801f1f'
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
              context.setActiveStep(ModalSteps.QuestionThree);
              context.updateContextData({
                answer4: undefined,
              });
            },
          }}
        />

        <View {...getTestId('View.d8cd1275-ccb1-49a7-b5e9-b2edc9a51699')}>
          <Text
            {...getTestId('Text.6df0ba93-fc7a-4b25-8741-2f6979a0a30a')}
            size={6}
            style={questionFour.question}>
            {t(
              isQattaSurvey
                ? 'Qatta.SurveyQ7.Question'
                : `survey.${context.surveyData.templateId}.q4.question`
            )}
          </Text>

          <View
            {...getTestId('View.2200c1ac-6192-47d4-8fbb-4d9bc6574ed5')}
            style={questionFour.container}>
            {Question()}
          </View>
        </View>

        <View
          {...getTestId('View.330f16e1-24de-471a-a707-079bdce0e3ca')}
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
