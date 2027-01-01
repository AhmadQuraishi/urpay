import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    questionContainer: {
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 0.5,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: AppStylesV2.page_padding,
    },
    answerContainer: {
      paddingVertical: 10,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    header: {
      backgroundColor: AppStylesV2.background_action,
      paddingVertical: 20,
      zIndex: 10,
    },
    searchContianer: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: 10,
    },
    categoriesContainer: {
      paddingLeft: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 10,
    },
    mainContainer: {
      backgroundColor: AppStylesV2.background_light,
    },
    Label: {
      color: AppStylesV2.content_heading,
      marginVertical: 10,
    },
    labelsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingRight: AppStylesV2.page_padding,
    },
    questionsTitle: {
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 0.5,
      paddingLeft: AppStylesV2.page_padding,
    },
    searchResultContainer: {
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 0.5,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 20,
    },
  });

export default style;
