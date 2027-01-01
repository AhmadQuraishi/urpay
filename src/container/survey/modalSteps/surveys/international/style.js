import {StyleSheet} from 'react-native';

export const questionOne = (AppStylesV2) =>
  StyleSheet.create({
    question: {
      lineHeight: 25,
    },
    optionsContainer: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginVertical: 20,
      height: 70,
    },
    optionText: (index, count) => ({
      maxWidth: 70,
      marginTop: 10,
      textAlign: 'center',
    }),
    mgOptionContainer: {
      margin: 0,
      padding: 0,
      flexDirection: 'column',
      alignItems: 'center',
    },
  });

export const questionTwo = (AppStylesV2) =>
  StyleSheet.create({
    labelStyle: {
      color: AppStylesV2.content_heading,
    },
    fieldStyle: {
      height: 100,
    },
  });

export const questionThree = (AppStylesV2) =>
  StyleSheet.create({
    optionsContainer: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginVertical: 20,
      height: 70,
    },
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
    optionText: (index, count) => ({
      maxWidth: 70,
      marginTop: 10,
      textAlign: 'center',
    }),
  });

export const questionFour = (AppStylesV2) =>
  StyleSheet.create({
    labelStyle: {
      color: AppStylesV2.content_heading,
    },
    fieldStyle: {
      height: 100,
    },
  });
