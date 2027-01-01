import {StyleSheet, I18nManager} from 'react-native';

const getFontFamily = () => {
  return I18nManager.isRTL === true ? 'SF Arabic' : 'SF Pro';
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    surveyTitleStyle: {
      fontSize: 24,
      fontFamily: getFontFamily(),
    },
    welcomeMessageTitleStyle: {
      color: AppStylesV2.content_heading,
    },
    welcomeMessageSubTitleStyle: {
      color: AppStylesV2.content_paragraph,
    },
    surveyPreviousButtonStyle: {
      backgroundColor: AppStylesV2.background_default,
      borderWidth: 0,
      borderRadius: 16,
      height: 56,
    },
    surveyPreviousButtonTextStyle: {
      fontSize: 16,
      color: AppStylesV2.primary,
      fontWeight: '500',
      fontFamily: getFontFamily(),
    },
    surveySubmitButtonStyle: {
      backgroundColor: AppStylesV2.primary,
      borderWidth: 0,
      borderRadius: 16,
      height: 56,
    },
    surveySubmitButtonTextStyle: {
      fontSize: 16,
      color: AppStylesV2.content_inverted,
      fontWeight: '500',
      fontFamily: getFontFamily(),
    },
    surveyNextButtonStyle: {
      backgroundColor: AppStylesV2.primary,
      borderWidth: 0,
      borderRadius: 16,
      height: 56,
    },
    surveyNextButtonTextStyle: {
      fontSize: 16,
      fontWeight: '500',
      color: AppStylesV2.content_inverted,
      fontFamily: getFontFamily(),
    },
    questionTitleStyle: {
      color: AppStylesV2.content_heading,
      fontSize: 20,
      fontWeight: '500',
      fontFamily: getFontFamily(),
    },
    inputAnswerStyle: {
      height: 100,
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 16,
      fontSize: 16,
      padding: 0,
      color: AppStylesV2.content_body,
      borderColor: AppStylesV2.new_background_color_23,
      borderWidth: 1,
      fontFamily: getFontFamily(),
      backgroundColor: AppStylesV2.input_default,
    },
    questionChoicesTitleStyle: {
      color: AppStylesV2.content_paragraph,
      fontSize: 14,
      fontWeight: '500',
      fontFamily: getFontFamily(),
    },
    surveyThankYouTitleStyle: {
      fontSize: 24,
      color: AppStylesV2.content_inverted,
      fontFamily: getFontFamily(),
    },
    surveyThankYouSubTitleStyle: {
      fontSize: 16,
      color: AppStylesV2.content_paragraph,
      fontWeight: '500',
      fontFamily: getFontFamily(),
    },
    thankYouMessageRateUsButtonStyle: {
      backgroundColor: AppStylesV2.primary,
      borderWidth: 0,
      borderRadius: 16,
      alignSelf: 'stretch',
      marginTop: 60,
      height: 56,
    },
    thankYouMessageRateUsButtonTextStyle: {
      fontSize: 16,
      color: AppStylesV2.content_inverted,
      fontFamily: getFontFamily(),
    },
  });

export default styles;
