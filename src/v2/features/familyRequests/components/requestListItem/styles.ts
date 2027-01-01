import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    card: {
      justifyContent: 'center',
      marginBottom: 12,
    },
    row: {
      flexDirection: 'row',
    },
    textWidthHalf: {
      flex: 1,
    },
    textWidthClosed: {
      flexShrink: 0,
    },
    dateSpace: {
      height: 7,
    },
    avatarSpace: {
      height: 15,
    },
    avatar: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    avatarNameSpace: {
      width: 7,
    },
    buttons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 20,
    },
    buttonHalf: {
      flex: 1,
    },
    buttonSpacing: {
      width: 12,
    },
    viewDetailsButton: {
      marginTop: 20,
    },
  });

export default styles;
