import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    contentContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    requestSpace: {
      height: 30,
    },
    requestItemContainer: {
      alignSelf: 'stretch',
    },
    juniorButton: {
      alignItems: 'center',
    },
    sheetButtonsRow: {
      flexDirection: 'row',
      alignSelf: 'stretch',
    },
    sheetButtonHalf: {
      flex: 1,
    },
    sheetButtonSpacing: {
      width: 12,
    },
    sheetContentContainer: {
      alignItems: 'center',
    },
    sheetTitle: {
      marginTop: appStylesV2.page_padding,
      marginBottom: appStylesV2.page_padding / 2,
    },
  });

export default styles;
