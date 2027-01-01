import { StyleSheet } from 'react-native';
import languageUtil from 'urpay/utils/languageUtil';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      position: 'relative',
    },
    card: {
      position: 'absolute',
      backgroundColor: AppStylesV2.background_default,
      borderRadius: AppStylesV2.border_radius_24,
      alignSelf: 'center',
    },

    cardIconsColor: AppStylesV2.content_inverted,

    emptyCardContainer: {
      paddingHorizontal: 0,
      paddingVertical: 0,
      marginHorizontal: 16,
      overflow: 'hidden',
      borderRadius: AppStylesV2.border_radius_24,
      backgroundColor: AppStylesV2.background_light,
      height: 377,
      paddingTop: AppStylesV2.page_padding,
    },
    emptyCardContainerKid: {
      backgroundColor: AppStylesV2.secondary_pink_400,
    },
    emptyCardHeader: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: AppStylesV2.page_padding,
    },
    emptyCardImageContainer: {
      position: 'absolute',
      bottom: 0,
      end: 0,
      width: '70%',
      aspectRatio: 1, // emptyCards_Revamp.png, so nothing is letterboxed
    },
    emptyCardImage: {
      width: '100%',
      height: '100%',
    },
    emptyCardContent: {
      flex: 1,
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingBottom: AppStylesV2.page_padding,
      paddingTop: 8,
    },
    emptyCardTexts: {
      gap: 4,
    },
    emptyCardTagline: {
      color: AppStylesV2.primary_100,
    },
    emptyCardTitle: {
      width: '55%',
      marginTop: 4,
    },
    emptyCardButton: {
      alignSelf: 'flex-start',
      marginStart: 8,
      marginBottom: 8,
    },
  });

export default styles;
