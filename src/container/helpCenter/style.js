import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    questionContainer: {
      borderTopColor: AppStylesV2.border_default,
      borderTopWidth: 0.5,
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
      zIndex: 10,
    },
    searchContianer: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: 10,
      flex: 1,
    },
    categoriesContainer: {
      paddingLeft: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 10,
    },
    categoriesLabel: {
      color: AppStylesV2.content_paragraph,
      marginVertical: 10,
    },
    mainContainer: {
      backgroundColor: AppStylesV2.background_light,
      flex: 1,
    },
    articlesContainer: {
      paddingLeft: AppStylesV2.page_padding,
      paddingTop: 20,
      marginBottom: 10,
    },
    videosContainer: {
      paddingLeft: AppStylesV2.page_padding,
      paddingTop: 20,
    },
    Label: {
      color: AppStylesV2.content_heading,
      marginVertical: 10,
    },
    viewAllLabel: {
      marginVertical: 10,
      color: AppStylesV2.primary,
    },
    labelsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingRight: AppStylesV2.page_padding,
    },
    questionsTitle: {
      borderBottomColor: AppStylesV2.content_paragraph,
      borderBottomWidth: 0.5,
      paddingLeft: AppStylesV2.page_padding,
    },
    container: {
      borderRadius: AppStylesV2.border_radius,
      // borderColor:'red',
      // borderWidth:0.5,
    },
    searchResultContainer: {
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 0.5,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 15,
    },
  });

export default style;
