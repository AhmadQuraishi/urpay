import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      padding: 16,
    },
    cardContainer: {
      paddingVertical: 24,
      paddingHorizontal: 16,
      justifyContent: 'center',
      alignItems: 'center',
      gap: 16,
    },
    headerContainer: {
      gap: 16,
      alignItems: 'center',
    },
    contentContainer: {
      width: '100%',
      gap: 24,
      marginTop: 32,
      marginBottom: AppStylesV2.page_padding,
    },
    laborRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 6
    },
    laborName: {
      gap: 4,
      flex: 1
    },
    copyRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
    },
    referenceNumberContainer: {
      gap: 4,
    },
    copyContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    amountRow: {
      gap: 4,
    },
    scheduleButton: {
      flexDirection: 'row',
      alignSelf:'center',
      paddingVertical: 16,
      gap: 6,
    },
    buttonRow: {
      flexDirection: 'row',
      gap: 20,
    },
    dividerColor: AppStylesV2.neutrals_400,
    copyTextColor: AppStylesV2.primary,
    schedulePaymentColor: AppStylesV2.content_action_light,
    buttonMinWidth: {
      minWidth: '47.5%',
    },
  });

export default styles;
