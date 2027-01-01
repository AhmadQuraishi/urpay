import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    title: {
      marginBottom: 8,
    },
    subtitle: {
      marginBottom: 24,
      opacity: 0.7,
    },
    infoRow: {
      width: '100%',
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      alignItems: 'center',
    },
    amountText: {
      marginTop: 4,
      color: AppStylesV2.primary,
    },
    footerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingBottom: 20,
      gap: 12,
    },
    footerButton: {
      flex: 1,
    },
  });

export default styles;
