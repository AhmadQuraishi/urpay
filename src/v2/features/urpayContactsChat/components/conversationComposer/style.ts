import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

export const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    composerOuter: {
      backgroundColor: appStylesV2.background_light,
    },
    suggestionsWrap: {
      paddingTop: appStylesV2.page_padding,
      paddingBottom: appStylesV2.page_padding / 2,
      backgroundColor: appStylesV2.background_light,
    },
    suggestionsTitle: {
      marginBottom: appStylesV2.page_padding / 2,
      paddingHorizontal: appStylesV2.page_padding,
      color: appStylesV2.content_body,
    },
    suggestionsRow: {
      paddingHorizontal: appStylesV2.page_padding,
      alignItems: 'center',
    },
    suggestionChip: {
      marginRight: appStylesV2.page_padding / 2,
      borderRadius: appStylesV2.border_radius_24,
      paddingHorizontal: appStylesV2.page_padding,
      backgroundColor: appStylesV2.background_light,
      borderColor: appStylesV2.border_default,
    },
    composerWrap: {
      borderTopWidth: 1,
      paddingHorizontal: appStylesV2.page_padding,
      paddingTop: appStylesV2.page_padding,
      paddingBottom: appStylesV2.page_padding,
      backgroundColor: appStylesV2.background_light,
      borderTopColor: appStylesV2.border_default,
    },
    composerTrigger: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      minHeight: 56,
      borderRadius: appStylesV2.border_radius_24,
      paddingHorizontal: appStylesV2.page_padding,
      backgroundColor: appStylesV2.neutrals_50,
    },
    composerTriggerDisabled: {
      opacity: 0.5,
    },
    composerPlaceholder: {
      flex: 1,
      marginRight: appStylesV2.page_padding / 2,
      color: appStylesV2.content_paragraph,
    },
    composerIcon: {
      color: appStylesV2.content_paragraph,
    },
    conversationModalContainer: {
      marginTop: appStylesV2.page_padding,
      paddingHorizontal: appStylesV2.page_padding,
      paddingBottom: appStylesV2.page_padding * 2,
    },
    backButton: {
      alignSelf: 'flex-start',
      marginBottom: appStylesV2.page_padding,
    },
    categoryContainer: {
      paddingBottom: appStylesV2.page_padding,
      alignItems: 'center',
    },
    categoryChip: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 40,
      paddingHorizontal: appStylesV2.page_padding,
      marginRight: appStylesV2.page_padding / 2,
      borderRadius: appStylesV2.border_radius_50,
      borderWidth: 1,
      borderColor: appStylesV2.border_default,
      backgroundColor: appStylesV2.background_light,
    },
    categoryChipActive: {
      backgroundColor: appStylesV2.primary,
      borderColor: appStylesV2.primary,
    },
    categoryChipText: {
      color: appStylesV2.content_paragraph,
    },
    categoryChipTextActive: {
      color: appStylesV2.content_inverted,
    },
    itemContainer: {
      paddingBottom: appStylesV2.page_padding,
    },
    itemButton: {
      width: '100%',
      justifyContent: 'flex-start',
      minHeight: 64,
      paddingHorizontal: appStylesV2.page_padding,
      paddingVertical: appStylesV2.page_padding,
      marginBottom: appStylesV2.page_padding / 2,
      borderRadius: appStylesV2.border_radius_12,
      borderWidth: 1,
      borderColor: appStylesV2.border_default,
      backgroundColor: appStylesV2.background_light,
    },
    itemButtonText: {
      color: appStylesV2.content_heading,
    },
    loadingText: {
      paddingVertical: appStylesV2.page_padding,
      color: appStylesV2.content_paragraph,
    },
  });
