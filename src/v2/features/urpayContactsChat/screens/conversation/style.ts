import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

export const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: appStylesV2.background_action,
    },
    content: {
      flex: 1,
      marginTop: appStylesV2.page_padding,
      backgroundColor: appStylesV2.background_default,
      borderTopLeftRadius: appStylesV2.border_radius_24,
      borderTopRightRadius: appStylesV2.border_radius_24,
      overflow: 'hidden',
    },
    headerBottomContainer: {
      paddingHorizontal: appStylesV2.page_padding,
      paddingBottom: appStylesV2.page_padding,
    },
    headerInfoRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexShrink: 1,
    },
    headerAvatarText: {
      color: appStylesV2.content_action,
    },
    headerInfoAvatar: {
      marginRight: appStylesV2.page_padding / 2,
    },
    headerInfoTextWrap: {
      flexShrink: 1,
      minWidth: 0,
    },
    headerInfoTitle: {
      marginBottom: 2,
    },
    headerInfoSubtitle: {
      marginTop: 1,
    },
    headerInfoStatus: {
      marginTop: 2,
    },
    messagesWrap: {
      flex: 1,
      paddingHorizontal: appStylesV2.page_padding,
      paddingTop: appStylesV2.page_padding / 2,
    },
    messagesContent: {
      flexGrow: 1,
      paddingBottom: appStylesV2.page_padding,
    },
    messagesEmptyContent: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingBottom: appStylesV2.page_padding,
    },
    emptyMessagesWrap: {
      flex: 1,
    },
    bubble: {
      maxWidth: '82%',
      marginVertical: 6,
      borderRadius: appStylesV2.border_radius_24,
      paddingVertical: 12,
      paddingHorizontal: 16,
    },
    messageText: {
      marginBottom: 2,
    },
    messageMetaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      marginTop: 4,
    },
    messageMetaTime: {
      lineHeight: 16,
    },
    messageMetaTick: {
      marginLeft: 4,
    },
    composerWrap: {
      borderTopWidth: 1,
      borderTopColor: appStylesV2.border_default,
      backgroundColor: appStylesV2.background_default,
      paddingHorizontal: appStylesV2.page_padding,
      paddingVertical: appStylesV2.page_padding,
    },
    composerRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    composerInput: {
      flex: 1,
      marginRight: appStylesV2.page_padding / 2,
    },
    sendBtn: {
      minWidth: 74,
    },
  });
