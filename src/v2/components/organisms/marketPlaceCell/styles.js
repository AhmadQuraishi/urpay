import {StyleSheet} from 'react-native';
const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      paddingHorizontal: 0,
      paddingVertical: 0,
      borderRadius: AppStylesV2.border_radius_16,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
    firstSection: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
    secondSection: {
      flex: 1,
      backgroundColor: AppStylesV2.background_light_30,
      paddingHorizontal: AppStylesV2.page_padding / 2,
    },
    thirdSection: {
      position: 'absolute',
      height: '100%',
      alignItems: 'flex-start',
      justifyContent: 'center',
      zIndex: 1,
      paddingHorizontal: AppStylesV2.page_padding / 2,
    },

    favoriteButton: {
      height: 12,
      width: 12,
    },
    image: {
      width: '100%',
      height: '100%',
      zIndex: -1,
      position: 'absolute',
    },

    topSection: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      margin: AppStylesV2.page_padding / 2,
    },
    badge: {
      backgroundColor: AppStylesV2.background_dark_50,
      padding: AppStylesV2.page_padding / 2,
      borderRadius: AppStylesV2.border_radius_50,
      color: AppStylesV2.content_inverted,
    },
    sectionContiner: {
      paddingTop: 24,
      paddingBottom: AppStylesV2.page_padding,
      gap: AppStylesV2.page_padding / 2,
      flex: 1,
    },
    titleSubTitle: {
      gap: AppStylesV2.page_padding / 4,
    },
    amounts: {
      justifyContent: 'space-between',
      gap: AppStylesV2.page_padding / 3,
    },
    amount: {
      color: AppStylesV2.content_body,
    },
  });

export default styles;
