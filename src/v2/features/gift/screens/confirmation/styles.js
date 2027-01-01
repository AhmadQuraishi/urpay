import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      padding: AppStylesV2.page_padding,
    },
    beneficiaryContainer: {
      paddingTop: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_light,
      borderRadius: AppStylesV2.border_radius,
      paddingVertical: AppStylesV2.page_padding,
    },
    header: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    giftCoverContainer: {
      alignItems: 'center',
      paddingVertical: AppStylesV2.page_padding,
    },
    giftCoverImage: {
      borderRadius: 12,
      marginBottom: 16,
    },
    amountContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: AppStylesV2.border_radius_24,
    },
    divider: {
      height: 1,
      backgroundColor: AppStylesV2.border_default,
      marginVertical: 12,
    },
    infoBox: {
      marginTop: 16,
    },
    carousel: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    cardDetails: {
      overflow: 'hidden',
      gap: 0,
    },
    headerStyle: {},
  });

export default styles;
