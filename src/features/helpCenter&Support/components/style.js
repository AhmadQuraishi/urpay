import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    bankCredantialsContainer: {
      backgroundColor: AppStylesV2.background_light_10,
      borderRadius: AppStylesV2.border_radius,
      padding: AppStylesV2.page_padding,
      marginTop: 24,
      marginBottom: 10,
    },
    keyValueContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottomColor: AppStylesV2.background_light_10,
      borderBottomWidth: 1,
      paddingVertical: 12,
    },
    keyValueLeft: {
      flexDirection: 'column',
    },
    cardStyle: {
      flexDirection: 'row',
      padding: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
      backgroundColor: AppStylesV2.background_light,
      alignItems: 'center',
      marginVertical: 4,
      ...AppStylesV2.shadow(),
    },
    mainContainer: {},
    inputFieldContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
      borderBottomColor: AppStylesV2.border_default,
    },
    focusedInput: {
      borderBottomColor: AppStylesV2.secondary_yellow,
    },
    inputField: {
      padding: 0,
      borderWidth: 0,
      shadowOpacity: 0,
      borderBottomWidth: 0,
      backgroundColor: 'transparent',
      elevation: 0,
      fontWeight: '400',
      maxWidth: 300,
    },
    limitText: {
      marginVertical: 10,
    },
    selectCardStyle: {
      flexDirection: 'row',
      //padding: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
      backgroundColor: AppStylesV2.background_light,
      alignItems: 'center',
      marginVertical: 4,
      ...AppStylesV2.shadow(),
    },
    pointsStyle: {
      color: AppStylesV2.primary,
      fontSize: 46,
    },
    amountStyle: {
      color: AppStylesV2.content_heading,
      fontSize: 32,
    },
    field: {
      marginTop: 15,
    },
  });

export default style;
