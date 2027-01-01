import { StyleSheet } from 'react-native';

const styles = (AppStylesV2: any) =>
  StyleSheet.create({
    screen: {
      backgroundColor: AppStylesV2.premium,
    },
    footer: {
      backgroundColor: AppStylesV2.premium,
    },
    benefitsContainer: {
      gap: AppStylesV2.page_padding,
      marginTop: 32,
    },
    contentContainer: {
      flexGrow: 1,
    },
    benefitSection: {
      width: '100%',
      overflow: 'hidden',
      borderRadius: AppStylesV2.border_radius_16,
    },
    benefitSectionImage: {
      position: 'absolute',
      height: '100%',
      width: '100%',
      left: 0,
      right: 0,
      bottom: 0,
      top: 0,
    },
    benefitSectionContent: {
      padding: AppStylesV2.page_padding,
      gap: 12,
    },
    benefitItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 10,
    },
    benefitItemIcon: {
      width: 53,
      height: 53,
    },
    benefitItemText: {
      rowGap: 3,
      flex: 1,
    },
    headerLogoContainer: {
      marginTop: 90,
      marginBottom: 50,
      alignSelf: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      width: 55,
      height: 55,
      backgroundColor: '#F6D475',
      shadowColor: '#F6D475',
      shadowOpacity: 1,
      shadowRadius: 50,
      shadowOffset: {
        width: 0,
        height: 0,
      },
      elevation: 22,
    },
    headerTextContainer: {
      rowGap: 3,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    headerAmountContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 2,
    },
  });

export default styles;
