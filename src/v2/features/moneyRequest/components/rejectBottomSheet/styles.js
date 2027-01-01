import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    bottomSheet: {},
    modalContent: {
      alignItems: 'center',
      paddingHorizontal: 16,
    },
    iconContainer: {
      width: 80,
      height: 80,
      borderRadius: 999,
      backgroundColor: AppStylesV2.content_tertiary,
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
    labelColor: AppStylesV2.content_heading,
    inputContainer: {
      marginTop: 8,
    },
    inputStyle: {
      textAlignVertical: 'top',
      minHeight: 80,
    },
    charCount: {
      alignSelf: 'flex-end',
      marginTop: 4,
    },
    countColor: AppStylesV2.content_paragraph,
    footerContainer: {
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
