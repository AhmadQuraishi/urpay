import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    listRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      paddingVertical: 14,
      gap: 12,
    },
    listRankNumber: {
      width: 28,
      alignItems: 'center',
    },
    listAvatarSmall: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    listUserInfo: {
      flex: 1,
    },
    listScoreRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    scoreIcon: {
      width: 20,
      height: 20,
    },
    currentUserRow: {
      backgroundColor: AppStylesV2.primary_300,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: AppStylesV2.primary_300,
    },
    // Tokens
    content_paragraph: AppStylesV2.content_paragraph,
    content_action: AppStylesV2.content_action,
    content_inverted: AppStylesV2.content_inverted,
  });

export default styles;
