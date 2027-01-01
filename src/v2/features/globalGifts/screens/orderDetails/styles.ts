import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    trackingCard: {
      padding: appStylesV2.page_padding,
      marginBottom: appStylesV2.page_padding,
      gap: appStylesV2.page_padding,
      borderRadius: 16,
    },
    trackingHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    trackingBody: {
      gap: 8,
    },
    trackingHeader: {
      alignItems: 'flex-start',
    },
    trackingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    trackingStatusRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    trackingTimeRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 2,
    },
    dotsRow: {
      ...StyleSheet.absoluteFillObject,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 4,
    },
    dot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: appStylesV2.content_disabled,
    },
    dotReached: {
      backgroundColor: appStylesV2.background_light,
    },
    productCard: {
      flexDirection: 'row',
      height: 120,
      padding: 0,
      marginBottom: appStylesV2.page_padding,
      overflow: 'hidden',
    },
    productImageWrapper: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    productImage: {
      width: 66,
      height: 74.4,
    },
    productInfo: {
      flex: 1,
      paddingHorizontal: 12,
      paddingVertical: appStylesV2.page_padding,
      justifyContent: 'space-between',
    },
    productTitleBlock: {
      gap: 2,
    },
    sectionCard: {
      paddingHorizontal: 0,
      paddingVertical: appStylesV2.page_padding,
      marginBottom: appStylesV2.page_padding,
      gap: appStylesV2.page_padding,
      borderRadius: 16,
    },
    sectionTitle: {
      paddingHorizontal: appStylesV2.page_padding,
      paddingVertical: 2,
    },
    sectionTitleRow: {
      height: 36,
      justifyContent: 'center',
      paddingHorizontal: appStylesV2.page_padding,
    },
    rows: {
      width: '100%',
    },
    summaryRows: {
      width: '100%',
      gap: 8,
    },
    detailRow: {
      height: 36,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
      paddingHorizontal: appStylesV2.page_padding,
    },
    detailLabel: {
      flex: 1,
    },
    detailValue: {
      flex: 1,
      textAlign: 'right',
    },
    divider: {
      height: 1,
      backgroundColor: appStylesV2.border_default,
    },
  });

export default styles;
