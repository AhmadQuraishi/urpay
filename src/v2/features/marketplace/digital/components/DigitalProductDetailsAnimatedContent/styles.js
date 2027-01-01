import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      justifyContent: 'flex-start',
      overflow: 'hidden',
    },
    flatList: {
      minWidth: '100%',
    },
    scrollViewContainer: {
      marginTop: -70,
      overflow: 'hidden',
      height: '100%',
    },
    contentContainerStyle: {
      paddingTop: 70,
    },
    container: {
      paddingBottom: 40,
    },
    flatListContent: {
      alignSelf: 'flex-start',
      paddingStart: AppStylesV2.page_padding,
      columnGap: 8,
    },
    content: {
      flex: 1,
      paddingTop: 18,
    },
    noPaddingTop: {
      paddingTop: 0,
    },
  });

export default styles;
