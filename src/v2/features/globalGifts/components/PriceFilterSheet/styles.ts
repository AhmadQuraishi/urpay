import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: appStylesV2.page_padding,
    },
    closeButton: {
      alignSelf: 'flex-start',
      paddingHorizontal: 0,
    },
    title: {
      marginTop: appStylesV2.page_padding / 2,
      marginBottom: appStylesV2.page_padding,
    },
    inputsRow: {
      flexDirection: 'row',
      gap: appStylesV2.page_padding,
    },
    input: {
      flex: 1,
    },
    footerContainer: {
      flexDirection: 'row',
      gap: appStylesV2.page_padding / 2,
    },
    footerButton: {
      flex: 1,
    },
  });

export default styles;
