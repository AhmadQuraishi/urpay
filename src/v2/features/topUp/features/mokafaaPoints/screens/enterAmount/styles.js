import { StyleSheet } from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    descriptionContainer: {
      marginBottom: 8,
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'center',
    },
    minAmountText: {
      marginTop: 8,
      marginBottom: 16,
    },
    errorText: {
      marginBottom: 8,
    },
    suggestedAmountsContainer: {

    },
    button: {
      marginBottom: 20,

    },
    descriptionText: AppStylesV2.content_positive
  });

export default styles;
