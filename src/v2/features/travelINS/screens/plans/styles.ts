import { StyleSheet } from 'react-native';
import { AppStylesV2Type } from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    content: {
      gap: appStylesV2.page_padding,
      paddingBottom: appStylesV2.page_padding,
    },
    card: {
      padding: appStylesV2.page_padding,
      backgroundColor: appStylesV2.background_light,
    },
    planHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingBottom: appStylesV2.page_padding,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: appStylesV2.border_default,
    },
    planIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: appStylesV2.field_top_padding,
    },
    planDetails: {
      flex: 1,
    },
    priceRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    benefitsSection: {
      paddingTop: appStylesV2.page_padding,
      gap: appStylesV2.field_top_padding,
    },
    moreButton: { alignSelf: 'center' },
    radio: {
      marginLeft: appStylesV2.field_top_padding,
      padding: 0,
    },
  });

export default styles;
