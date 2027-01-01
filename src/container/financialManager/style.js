import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignSelf: 'stretch',
      backgroundColor: AppStylesV2.background_default,
    },
    sectionHeaderContainer: {
      alignSelf: 'stretch',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 32,
      marginBottom: 24,
    },
    linkAccount: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    contentContainer: {
      alignSelf: 'stretch',
      paddingHorizontal: 16,
    },
    contentHeaderContainer: {
      alignSelf: 'stretch',
      marginVertical: 14,
    },
    loadingContainer: {
      alignSelf: 'stretch',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16,
    },
    accountListContainer: {
      backgroundColor: AppStylesV2.background_default,
      paddingHorizontal: 0,
    },
    emptyContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 100,
    },
    buttonContainer: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      left: 0,
      alignSelf: 'stretch',
      padding: 16,
      paddingBottom: 30,
      backgroundColor: AppStylesV2.background_default,
    },
  });

export default styles;
