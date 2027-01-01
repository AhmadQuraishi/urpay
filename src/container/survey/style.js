import {Platform, StyleSheet} from 'react-native';
import {SurveyTemplate} from '../../api/survey.types';

export const modal = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_default,
      height: '100%',
      paddingBottom: 20,
      paddingTop: Platform.OS == 'ios' ? 0 : 30,
    },
  });

export const basePage = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      height: '100%',
      justifyContent: 'space-evenly',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    footerButtonsContainer: {
      justifyContent: 'space-between',
      gap: 8,
      height: 110,
    },
  });

export const questionOne = (AppStylesV2) =>
  StyleSheet.create({
    question: {
      lineHeight: 25,
    },
    optionsContainer: (templateId) => ({
      flexDirection: 'row',
      width: '100%',
      justifyContent:
        templateId == SurveyTemplate.CSAT_MONEY_GRAM
          ? 'space-between'
          : 'center',
      alignItems:
        templateId == SurveyTemplate.CSAT_MONEY_GRAM ? 'baseline' : 'center',
      marginVertical: 20,
      height: 70,
    }),
    optionButton: (v, context) => {
      return {
        borderWidth: 1,
        borderRadius: 5,
        flex: 1,
        backgroundColor:
          context.surveyData.answer1 == v
            ? AppStylesV2.secondary_yellow
            : AppStylesV2.background_light,
        borderColor:
          context.surveyData.answer1 == v
            ? AppStylesV2.secondary_yellow
            : AppStylesV2.content_paragraph,
        height: context.surveyData.answer1 == v ? 45 : 40,
        marginStart: v == 1 ? 0 : 2,
        marginEnd: v == 10 ? 0 : 2,
      };
    },
    limitsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    limitText: {
      maxWidth: 70,
      marginTop: 10,
    },
    mgOptionContainer: {
      margin: 0,
      padding: 0,
      flexDirection: 'column',
      alignItems: 'center',
    },
  });

export const questionTwo = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      marginVertical: 20,
    },
    otherLabelStyle: {
      color: AppStylesV2.content_heading,
      marginVertical: 20,
    },
    otherFieldStyle: {
      height: 100,
    },
  });

export const questionThree = (AppStylesV2) =>
  StyleSheet.create({
    question: {
      lineHeight: 25,
    },
    container: {
      marginVertical: 20,
    },
    labelStyle: {
      color: AppStylesV2.content_heading,
    },
    fieldStyle: {
      height: 100,
    },
    optionsContainer: (templateId) => ({
      flexDirection: 'row',
      width: '100%',
      justifyContent:
        templateId == SurveyTemplate.CSAT_MONEY_GRAM
          ? 'space-between'
          : 'center',
      alignItems:
        templateId == SurveyTemplate.CSAT_MONEY_GRAM ? 'baseline' : 'center',
      marginVertical: 20,
      height: 70,
    }),
    optionButton: (v, context) => {
      return {
        borderWidth: 1,
        borderRadius: 5,
        backgroundColor:
          context.surveyData.answer3 == v
            ? AppStylesV2.secondary_yellow
            : AppStylesV2.background_light,
        borderColor:
          context.surveyData.answer3 == v
            ? AppStylesV2.secondary_yellow
            : AppStylesV2.content_paragraph,
        height: 60,
        width: 60,
        marginStart: v == 1 ? 0 : 2,
        marginEnd: v == 10 ? 0 : 2,
      };
    },
    limitText: (index, count) => ({
      maxWidth: 70,
      marginTop: 10,
      textAlign: index == 0 ? 'left' : index == count - 1 ? 'right' : 'center',
    }),
  });

export const questionFour = (AppStylesV2) =>
  StyleSheet.create({
    question: {
      lineHeight: 25,
    },
    container: {
      marginVertical: 20,
    },
  });

export const success = (AppStylesV2) =>
  StyleSheet.create({
    pageContainer: {
      height: '100%',
      justifyContent: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    message: {
      flex: 1,
    },
  });
