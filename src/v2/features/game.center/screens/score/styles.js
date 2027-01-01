import {StyleSheet} from 'react-native';

const styles = AppStylesV2 =>
  StyleSheet.create({
    screen: {
      flex: 1,
    },
    heroImage: {
      width: '100%',
      height: 280,
    },
    contentContainer: {
      flex: 1,
      padding: AppStylesV2.page_padding,
      gap: 16,
    },
    scoreCard: {
      alignItems: 'center',
      paddingVertical: 24,
      gap: 8,
    },
    rankBannerWrapper: {
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 8,
    },
    rankBannerIcon: {
      position: 'absolute',
      top: 0,
      left: 0,
    },
    rankBannerTextOverlay: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 12,
      gap: 4,
    },
    scoreRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    coinIcon: {
      width: 32,
      height: 32,
    },
    lastRoundBadge: {
      backgroundColor: AppStylesV2.background_success,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 4,
    },
    hintCard: {
      paddingVertical: 14,
      paddingHorizontal: 16,
    },
    buttonsContainer: {
      gap: 12,
      flexDirection:"row",
      alignItems:"center"
    },
    flexButton: {
      flex: 1,
    },
    content_paragraph: AppStylesV2.content_paragraph,
    content_action: AppStylesV2.content_action,
    content_tertiary: AppStylesV2.content_tertiary,
    background_success: AppStylesV2.background_success,
    background_light: AppStylesV2.background_light,
    content_inverted: AppStylesV2.content_inverted,
    primary_100: AppStylesV2.primary_100,
    primary_200: AppStylesV2.primary_200,
    primary_300: AppStylesV2.primary_300,
    primary_500: AppStylesV2.primary_500,
  });

export default styles;
