import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: AppStylesV2.background_action,
      paddingLeft: AppStylesV2.page_padding,
      paddingRight: AppStylesV2.page_padding,
    },

    bigText: {
      textAlign: 'center',
      color: AppStylesV2.content_heading,
    },
    animationIcon: {
      width: 350,
      height: 350,
    },
    lineSeparator: {
      backgroundColor: AppStylesV2.content_heading,
      width: 30,
      height: 5,
      borderRadius: 5,
      marginTop: 20,
      marginBottom: 20,
    },
    backButt: {
      width: '100%',
      marginBottom: 20,
      backgroundColor: AppStylesV2.button_secondary,
    },

    actionsContainer: {
      flexDirection: 'row',
      marginTop: 10,
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      minWidth: 100,
      marginHorizontal: AppStylesV2.page_padding,
      borderRadius: 60 / 2,
      height: 60,
      borderColor: AppStylesV2.border_default,
      borderWidth: 1,
      // transform: [{translateY: -30}],
    },

    actionContainer: {
      marginHorizontal: 10,
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
export default style;
