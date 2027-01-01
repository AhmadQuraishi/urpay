//@flow

import getTestId from 'urpay/utils/getTestId';
import {SuccessNewContainer} from '../../../components/SuccessNewContainer';
import React, {useContext} from 'react';
import {useTranslation} from 'react-i18next';
import {PageSpace} from '../../../components/PageSpace/pageSpace';
import {View} from 'react-native';
import Button from '../../../components/ButtonV2';
import {useNavigation} from '@react-navigation/core';
import {basePage, success} from '../style';
import type {SurveyModalContextType} from '../index';
import {MultiStepFlowContext} from '../../../components/MultiStepFlow/multiStepFlow';
import {SurveyTemplate} from '../../../api/survey.types';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  amount: number,
};
export const Success = (props: Props) => {
  const basePages = useStyle(basePage);
  const successStyle = useStyle(success);
  const {t} = useTranslation();
  const navigation = useNavigation();

  const context: SurveyModalContextType = useContext(MultiStepFlowContext);

  const getTitle = () => {
    switch (context.surveyData.templateId) {
      case SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT:
        return t('Qatta.QSSuccess.Title');
      case SurveyTemplate.CSAT_MONEY_GRAM:
      case SurveyTemplate.CSAT_W2W:
      case SurveyTemplate.CSAT_CARD_PAYMENT:
      case SurveyTemplate.CSAT_FOOD_PICKUP:
        return t('survey.thankYou');
      default:
        return t('survey.submitted');
    }
  };

  const getMessage = () => {
    switch (context.surveyData.templateId) {
      case SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT:
        return t('Qatta.QSSuccess.Description');
      case SurveyTemplate.CSAT_MONEY_GRAM:
      case SurveyTemplate.CSAT_W2W:
      case SurveyTemplate.CSAT_CARD_PAYMENT:
      case SurveyTemplate.CSAT_FOOD_PICKUP:
        return t('survey.thankYouForFeedback');
      default:
        return t('survey.submittedDesc');
    }
  };

  const isQattaSurvey = React.useMemo(
    () =>
      context.surveyData.templateId ===
      SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT,
    [context.surveyData.templateId]
  );

  return (
    <View
      {...getTestId('View.9dad7631-6022-4bf9-9f30-42b2a35fc086')}
      style={successStyle.pageContainer}>
      <SuccessNewContainer
        {...getTestId(
          'SuccessNewContainer.5364fcfc-967d-45d2-a4d7-4a16e03edcf6'
        )}
        style={successStyle.message}
        message={getMessage()}
        title={getTitle()}
        iconName={isQattaSurvey ? 'ThankYou' : undefined}
      />
      <PageSpace
        {...getTestId('PageSpace.241c9011-4427-4d9f-8029-1336e60318bb')}
      />

      <View
        {...getTestId('View.2a5e7470-2344-48ca-98a3-8197f9d28cbc')}
        style={basePages.footerButtonsContainer}>
        <Button
          label={t(
            isQattaSurvey ? 'Qatta.QSSuccess.PrimaryButton' : 'general.done'
          )}
          action={() => {
            context.close();
          }}
          type={'primary'}
          style={{marginTop: 50}}
        />
      </View>
    </View>
  );
};
