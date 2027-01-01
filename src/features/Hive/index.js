import getTestId from 'urpay/utils/getTestId';
import React, { useState } from 'react';
import { HiveCFMView } from '@hivecfm/react-native-hivecfm/src/index';
import { useTranslation } from 'react-i18next';
import styles from './styles';
import {
  getCustomHeaderForHive,
  HIVE_SURVEY_END_POINTS,
  filterResponse,
} from './utils';
import Env from 'urpay/env';
import { Util } from 'urpay/utils/index';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

const Hivedashboard = (props) => {
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);
  const { i18n } = useTranslation();
  const { onCloseSurvey, showSurvey, userID, interactionID = '' } = props;
  const hiveConfig = Util.RemoteConfig.getHiveConfig();
  const [response, setResponse] = useState(null);
  const handleOnClose = () => {
    if (onCloseSurvey) {
      onCloseSurvey(response);
    }
    setResponse(null);
  };

  return (
    <HiveCFMView
      {...getTestId('HiveCFMView.NGFlNTljNTUtNTMx')}
      isVisible={showSurvey}
      language={i18n?.language}
      baseUrl={`${Env.SURVEY_BASE_URL}/api/`}
      generateTokenURL={HIVE_SURVEY_END_POINTS.GenerateTokenURL}
      getRelevantSurveyURL={HIVE_SURVEY_END_POINTS.GetRelevantSurveyURL}
      getSurveyByInvitationURL={HIVE_SURVEY_END_POINTS.GetSurveyByInvitationURL}
      saveResponseURL={HIVE_SURVEY_END_POINTS.SaveResponseURL}
      customerCIC={userID}
      interactionID={interactionID}
      customHeaders={getCustomHeaderForHive(i18n)}
      surveyBackgroundColor={AppStylesV2.background_light}
      onClose={handleOnClose}
      onActionLog={(url, desc) => {
        const submittedResponse = filterResponse(desc);
        if (submittedResponse) {
          setResponse(submittedResponse);
        }
      }}
      username={hiveConfig?.username}
      password={hiveConfig?.password}
      surveyFocusColor={AppStylesV2.border_action}
      surveyFocusFontColor={AppStylesV2.content_heading}
      surveyTitleStyle={style.surveyTitleStyle}
      surveyPreviousButtonStyle={style.surveyPreviousButtonStyle}
      surveyPreviousButtonTextStyle={style.surveyPreviousButtonTextStyle}
      surveySubmitButtonStyle={style.surveySubmitButtonStyle}
      surveySubmitButtonTextStyle={style.surveySubmitButtonTextStyle}
      surveyNextButtonStyle={style.surveyNextButtonStyle}
      surveyNextButtonTextStyle={style.surveyNextButtonTextStyle}
      // Welcome screen style
      welcomeMessageTitleStyle={style.welcomeMessageTitleStyle}
      welcomeMessageSubTitleStyle={style.welcomeMessageSubTitleStyle}
      welcomeMessageTakeSurveyButtonStyle={{}}
      welcomeMessageTakeSurveyButtonTextStyle={{}}
      // Question style
      questionTitleStyle={style.questionTitleStyle}
      inputAnswerStyle={style.inputAnswerStyle}
      questionChoicesBackgroundStyle={{}}
      questionChoicesTitleStyle={style.questionChoicesTitleStyle}
      // Thank you screen style
      surveyThankYouTitleStyle={style.surveyThankYouTitleStyle}
      surveyThankYouSubTitleStyle={style.surveyThankYouSubTitleStyle}
      thankYouMessageRateUsButtonStyle={style.thankYouMessageRateUsButtonStyle}
      thankYouMessageRateUsButtonTextStyle={
        style.thankYouMessageRateUsButtonTextStyle
      }
    />
  );
};

export default Hivedashboard;
