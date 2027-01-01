import {StyleSheet} from 'react-native';

const styles = AppStylesV2 =>
  StyleSheet.create({
    // ─── Section header ───────────────────────────────────────────
    sectionHeader: {
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: 12,
      backgroundColor: AppStylesV2.background_default,
    },
    // ─── Buttons ──────────────────────────────────────────────────
    buttonRow: {
      flexDirection: 'row',
      alignItems:"center",
      gap: 16,
    },
    flexButton: {
      flex: 1,
    },
    playButton: {
      marginHorizontal: AppStylesV2.page_padding,
      marginBottom: 8,
    },
    // ─── Floating card ────────────────────────────────────────────
    floatingCard: {
      position: 'absolute',
      bottom: 16,
      left: 16,
      right: 16,
      borderRadius: 16,
    },
    // ─── Tokens ───────────────────────────────────────────────────
    content_paragraph: AppStylesV2.content_paragraph,
    content_action: AppStylesV2.content_action,
    primary_100: AppStylesV2.primary_100,
    primary_200: AppStylesV2.primary_200,
    primary_300: AppStylesV2.primary_300,
    primary_500: AppStylesV2.primary_500,
    content_inverted: AppStylesV2.content_inverted,
    background_light: AppStylesV2.background_light,
    background_default: AppStylesV2.background_default,
    content_disabled: AppStylesV2.content_disabled,
  });

export default styles;
