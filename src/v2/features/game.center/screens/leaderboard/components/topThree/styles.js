import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    topThreeContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: 16,
      paddingBottom: 24,
    },
    podiumRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'center',
      gap: 4,
    },
    podiumCenter: {
      flex: 1.2,
      alignItems: 'center',
      marginBottom: 8, // raised higher than sides
    },
    podiumSide: {
      flex: 1,
      alignItems: 'center',
    },
    podiumColumn: {
      alignItems: 'center',
      gap: 4,
    },
    crownImage: {
      width: 48,
      height: 48,
      marginBottom: -8,
      zIndex: 2,
    },
    rankNumberBadge: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: `${AppStylesV2.content_disabled}44`,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: -4,
      zIndex: 2,
    },
    avatarBorderRing: {
      borderColor: `${AppStylesV2.background_light}33`,
      borderStyle: 'solid',
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarCircle: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    podiumScoreRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
    },
    // Tokens
    content_inverted: AppStylesV2.content_inverted,
    primary_turquoise_500: AppStylesV2.primary_turquoise_500,
    secondary_green_600: AppStylesV2.secondary_green_600,
    secondary_pink: AppStylesV2.secondary_pink,
  });

export default styles;
