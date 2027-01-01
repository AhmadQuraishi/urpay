import {StyleSheet} from 'react-native';
import {lightShadow} from 'src/v2/features/marketplace/util';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      ...lightShadow({
        shadowOpacity: 0.05,
        width: 0,
        height: 1,
        shadowColor: AppStylesV2.background_dark_30,
      }),
      borderRadius: 24,
      paddingVertical: 24,
      backgroundColor: AppStylesV2.background_light,
    },
    ph: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    flexRow: {
      flexDirection: 'row',
    },
    alignCenter: {
      alignItems: 'center',
    },
    flexFill: {
      flex: 1,
    },
    spaceBetween: {
      justifyContent: 'space-between',
    },
    mv24: {
      marginVertical: 24,
    },
    containedSection: {
      maxHeight: 150,
    },
    dropShadow: {
      width: '100%',
      height: 64,
      marginTop: -64,
    },
    mb24: {
      marginBottom: 24,
    },
    mb16: {
      marginBottom: 16,
    },
    chipStyle: {
      flexBasis: '30%',
      flexGrow: 1,
      justifyContent: 'center',
    },
    chipsFilterContainer: {
      marginVertical: 0,
      marginTop: AppStylesV2.page_padding,
      gap: 16,
    },
  });
export default styles;
