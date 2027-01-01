import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    contentContainer: {
      paddingTop: 0,
    },
    editSectionContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingTop: 24,
      alignItems: 'center',
    },
    itemContainer: {
      marginBottom: 8,
      // borderRadius: 16,
      // borderWidth: 1.5,
    },
    mobileNumberContainer: {
      paddingTop: 42,
      paddingBottom: 20,
    },
    mobileNumberLabel: {
      marginBottom: 16,
      fontSize: 14,
      color: AppStylesV2.content_heading,
    },
    confirmButton: {
      width: '100%',
      alignSelf: 'center',
      marginTop: 16,
    },
    listContainer: {
      marginTop: 24,
    },
    footerContainer: {
      paddingTop: 4,
      paddingBottom: 40,
    },
    loaderContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    inputTextFieldStyle: {
      color: AppStylesV2.content_body,
    },
    loadMoreIndicator: {
      paddingBottom: 16,
    },
    inputFieldStyle: {
      marginTop: 4,
    },
  });

export default style;
