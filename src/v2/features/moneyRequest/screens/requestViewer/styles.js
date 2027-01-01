import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    contactCard: {
    },
    trailingContainer: {
      alignItems: 'flex-end',
    },
    dateColor: AppStylesV2.content_paragraph,
    labelColor: AppStylesV2.content_heading,
    placeholderColor: AppStylesV2.content_paragraph,
    countColor: AppStylesV2.content_paragraph,

    // Modal styles
    modalContent: {
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    iconContainer: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: AppStylesV2.info_light,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
    },
    iconContainerCancel: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: AppStylesV2.danger_light,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
    },
    modalTitle: {
      textAlign: 'center',
      marginBottom: 8,
    },
    modalSubtitle: {
      textAlign: 'center',
      marginBottom: 16,
    },
    commentInputContainer: {
      width: '100%',
      marginTop: 8,
    },
    commentInput: {
      width: '100%',
      minHeight: 80,
      borderWidth: 1,
      borderColor: AppStylesV2.border,
      borderRadius: 10,
      padding: 12,
      marginTop: 8,
      fontSize: 14,
      color: AppStylesV2.content_heading,
      textAlignVertical: 'top',
      backgroundColor: AppStylesV2.background_light,
    },
    charCount: {
      alignSelf: 'flex-end',
      marginTop: 4,
    },
    modalFooterContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 12,
    },
    cancelButton: {
      flex: 1,
    },
    confirmButton: {
      flex: 1,
    },
  });

export default styles;
