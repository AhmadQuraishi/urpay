import {StatusBar, StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      paddingTop: StatusBar.currentHeight,
    },
    pageContainer: {
      flex: 1,
    },
    headerContainer: {
      marginBottom: 0,
      height: 20,
    },
    section2: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 22,
    },
    contentContainer: {
      flexGrow: 1,
      paddingBottom: 100,
    },
    formBody: {
      flex: 1,
    },
    switchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    switcher: {
      marginTop: 0,
      marginRight: 8,
    },
    modalImage: {
      alignSelf: 'center',
      marginTop: 24,
      marginBottom: 32,
    },
    modal: {
      paddingHorizontal: 16,
    },
    rowDirection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
  });

export default styles;
