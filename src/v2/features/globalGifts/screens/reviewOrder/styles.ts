import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    productCard: {
      flexDirection: 'row',
      height: 120,
      padding: 0,
      paddingHorizontal: 0,
      paddingVertical: 0,
      marginBottom: 24,
      overflow: 'hidden',
    },
    productImageWrapper: {
      width: 108,
      height: 120,
      backgroundColor: appStylesV2.background_default,
      alignItems: 'center',
      justifyContent: 'center',
    },
    productImage: {
      width: 108,
      height: 120,
    },
    productInfo: {
      flex: 1,
      paddingHorizontal: 12,
      paddingVertical: appStylesV2.page_padding,
      justifyContent: 'center',
      gap: appStylesV2.page_padding,
    },
    productTexts: {
      gap: 2,
    },
    sectionCard: {
      padding: appStylesV2.page_padding,
      marginBottom: 24,
      gap: appStylesV2.page_padding,
    },
    amountCard: {
      paddingHorizontal: 0,
      marginBottom: 24,
      gap: appStylesV2.page_padding,
    },
    amountRows: {
      gap: 8,
    },
    sectionHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      minHeight: 32,
    },
    sectionTitle: {
      flex: 1,
    },
    receiverRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    receiverInfo: {
      flex: 1,
      gap: 4,
    },
    summaryRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 36,
      paddingHorizontal: appStylesV2.page_padding,
    },
    amountTitleRow: {
      height: 36,
      justifyContent: 'center',
      paddingHorizontal: appStylesV2.page_padding,
    },
    divider: {
      height: 1,
      backgroundColor: appStylesV2.border_default,
    },
  });

export default styles;
