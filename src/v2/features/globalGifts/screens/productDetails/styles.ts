import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    imageContainer: {
      marginBottom: appStylesV2.page_padding,
    },
    imageWrapper: {
      width: '100%',
      height: '100%',
    },
    infoCard: {
      paddingVertical: 16,
      paddingHorizontal: 12,
      marginBottom: appStylesV2.page_padding,
      gap: 16,
      borderRadius: 16,
      backgroundColor: appStylesV2.background_light,
    },
    divider: {
      height: 1,
      borderRadius: 1,
      backgroundColor: appStylesV2.neutrals_100,
    },
    descriptionBlock: {
      paddingHorizontal: 4,
      gap: 16,
    },
    sectionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    chevronExpanded: {
      transform: [{rotate: '180deg'}],
    },
    sectionTitle: {
      flex: 1,
    },
    shippingCard: {
      padding: 16,
      marginBottom: appStylesV2.page_padding,
      gap: 16,
      borderRadius: 16,
      backgroundColor: appStylesV2.background_light,
    },
    shippingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 20,
    },
    shippingTexts: {
      flex: 1,
      gap: 4,
    },
    footerTotalRow: {
      paddingHorizontal: appStylesV2.page_padding,
      marginVertical: appStylesV2.page_padding ,
    },
    footerTotalContent: {
      gap: 2,
      alignItems: 'flex-start',

    },
    originalPrice: {
      textDecorationLine: 'line-through',
    },
  });

export default styles;
