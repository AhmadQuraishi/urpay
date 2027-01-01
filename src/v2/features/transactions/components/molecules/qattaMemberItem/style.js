import {Dimensions, StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    itemContainer: {
      marginBottom: 8,
    },
    card: {
      borderRadius: 8,
      shadowColor: 'shadow_default',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    mainContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    container: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    underLine: {
      borderBottomColor: AppStylesV2.background_gray_10,
      borderBottomWidth: 2,
      width: Dimensions.get('screen').width * 0.8,
      alignSelf: 'center',
      marginLeft: '10%',
    },
    svgIconContainer: {
      height: 42,
      width: 42,
      borderRadius: 42,
      alignItems: 'center',
      justifyContent: 'center',
    },
    avatarContainer: {
      position: 'relative',
    },
    avatar: {
      height: 42,
      width: 42,
      borderRadius: 21,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoBadge: {
      position: 'absolute',
      bottom: -2,
      right: -2,
      backgroundColor: 'primary_default',
      borderRadius: 8,
      padding: 2,
    },
    textContainer: {
      marginLeft: 10,
    },
    title: {
      maxWidth: 230,
    },
    subTitleSpacer: {
      height: 4,
    },
    subTitle: {
      fontSize: 12,
    },
    tagsContainer: {
      alignSelf: 'center',
    },
    tagContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: AppStylesV2.border_radius,
      paddingHorizontal: AppStylesV2.page_padding / 2,
      paddingVertical: AppStylesV2.page_padding / 4,
    },
    tagIconSpacer: {
      width: 4,
    },
    tagTextColor: AppStylesV2.content_action,
    amountContainer: {
      justifyContent: 'center',
      alignItems: 'flex-end',
    },
    dateSpacer: {
      height: 4,
    },
    statusText: {
      fontSize: 10,
    },
    spacer: {
      height: 8,
    },
    
    content_body: AppStylesV2.content_body,
    content_inverted: AppStylesV2.content_inverted,
    content_warning: AppStylesV2.content_warning,
    content_success: AppStylesV2.content_success,
    content_negative: AppStylesV2.content_negative,
  });

export default styles;
