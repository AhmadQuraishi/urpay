import {StyleSheet} from 'react-native';
import {AppStylesV2} from 'src/AppV2.style';

export const styles = (appStyles: typeof AppStylesV2) =>
  StyleSheet.create({
    card: {
      marginHorizontal: 16,
    },
    container: {
      gap: 8,
      paddingVertical: 8,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    messageContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 8,
      gap: 8,
    },
    messageIcon: {
      marginRight: 0,
    },
    messageText: {
      flex: 1,
    },
    inputWrapper: {
      overflow: 'hidden',
    },
    inputField: {
      marginTop: 0,
      marginBottom: 0,
      backgroundColor: 'transparent',
    },
    inputFieldContainer: {
      borderWidth: 0,
      borderColor: 'transparent',
      backgroundColor: 'transparent',
      paddingHorizontal: 0,
      borderRadius: 0,
      paddingVertical: 0,
      paddingTop: 0,
      paddingBottom: 0,
      paddingLeft: 0,
      paddingRight: 0,
      minHeight: 48,
      height: 48,
      flex: 1,
    },
  });
