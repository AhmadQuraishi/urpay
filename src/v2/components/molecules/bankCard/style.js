import {Platform, StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    // cardShadow: {
    //   shadowColor: AppStylesV2.background_dark_80,
    //   shadowOffset: {
    //     width: -1,
    //     height: -2,
    //   },
    //   shadowOpacity: 0.8,
    //   shadowRadius: 16,
    //   elevation: 16,
    //   backgroundColor: AppStylesV2.background_dark_10,
    //   borderRadius: AppStylesV2.border_radius_24,
    // },
    // cardShadow2: {
    //   shadowColor: AppStylesV2.background_dark_40,
    //   shadowOffset: {
    //     width: 0,
    //     height: -1,
    //   },
    //   shadowOpacity: .9,
    //   shadowRadius: 8,
    //   elevation: 16,
    //   backgroundColor: AppStylesV2.background_dark_10,
    //   borderRadius: AppStylesV2.border_radius_24,
    // },
    cardTopSection: {
      flexDirection: 'row',
    },

    innerInfo: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: AppStylesV2.page_padding * 1,
      justifyContent: 'space-between',
      flex: 1,
    },
    cardBottomSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
    },
    backgroundImageContainer: {
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      position: 'absolute',
      top: 0,
    },
    backgroundImage: {
      top: 0,
      width: '100%',
      height: '100%',
      overflow: 'hidden',
    },
    cardMiddleSection: {
      gap: 24,
    },
    bottomSecureSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    bottomSecureWithCopy: {
      flexDirection: 'row',
      alignItems: 'flex-end',
    },
    bottomSecureElement: {
      gap: 2,
    },
    bottomRightContainer: {
      alignItems: 'flex-end',
      gap: 8,
    },
    statusBadge: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 100,
    },

    lockedContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: 'center',
      alignItems: 'center',
      gap: 4,
    },

    cardNumber: {flexDirection: 'row', gap: 14, direction: 'ltr'},
    cardNumberWithDots: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 18,
      direction: 'ltr',
    },
    ltrDirection: {
      direction: 'ltr',
    },
  });

export default style;
