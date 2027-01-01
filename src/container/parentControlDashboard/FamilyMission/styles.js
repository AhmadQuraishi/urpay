import {Dimensions, StyleSheet} from 'react-native';

export const MissionEntryStyle = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {height: Dimensions.get('window').height * 0.9},
    pageContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    checksListContainer: {
      width: '100%',
    },
    checkContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    checkText: {
      marginStart: 8,
    },
    buttonLisContainer: {
      height: Dimensions.get('screen').height * 0.3,
      justifyContent: 'space-between',
      width: '90%',
    },
  });
export const memberItemStyle = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 5,
      borderColor: AppStylesV2.secondary_yellow,
      paddingHorizontal: 0,
      paddingVertical: 6,
    },
    rowsContainer: {
      flex: 1,
      flexDirection: 'column',
      marginStart: 20,
      paddingEnd: 20,
      marginBottom: -5,
    },
    checkboxContainer: {
      marginStart: 'auto',
      alignItems: 'flex-end',
    },
  });
