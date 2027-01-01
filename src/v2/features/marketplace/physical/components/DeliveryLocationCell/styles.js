import {StyleSheet} from 'react-native';

export default (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    card: {
      marginBottom: 16,
      borderWidth: 1,
      borderColor: AppStylesV2.border_default,
    },
    avatar: {
      marginRight: 10,
      height: 48,
      width: 48,
    },
    contentContainer: {
      flex: 1,
    },
    titleContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      flex: 1,
      // borderWidth: 1,
      minHeight: 20,
      marginBottom: 6,
    },
    titleText: {
      lineHeight: 16.71,
      flex: 1,
      maxWidth: 166,
    },
    tag: {
      // flex: 1,
      position: 'absolute',
      right: 0,
      top: 0,
      paddingVertical: 4,
      paddingHorizontal: 8,
    },
    subTitleText: {
      flex: 1,
      lineHeight: 14.4,
    },
    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'flex-end',
      marginTop: 10,
      paddingBottom: 4,
    },
    button: {
      paddingHorizontal: 0,
    },
    switcher: {
      marginTop: 0,
      marginRight: 10,
    },
    switcherText: {color: AppStylesV2.content_body},
    selectedCard: {
      borderColor: AppStylesV2.border_action,
    },
  });
