import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    bankCredantialsContainer: {
      backgroundColor: AppStylesV2.background_light_10,
      borderRadius: AppStylesV2.border_radius,
      padding: AppStylesV2.page_padding,
      marginTop: 24,
      //marginBottom: 10,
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
      //padding: AppStylesV2.page_padding,
      //borderRadius: AppStylesV2.border_radius,
      alignItems: 'center',
      //marginVertical: 4,
      // ...AppStylesV2.shadow(),
    },
    cardsContainerStyles: {
      shadowColor: 'transparent',
      shadowOpacity: 0,
      shadowOffset: {width: 0, height: 0},
      shadowRadius: 0,
      elevation: 0,
    },
    mainContainer: {},
    inputFieldContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
      borderBottomColor: AppStylesV2.border_default,
    },
    focusedInput: {
      borderBottomColor: AppStylesV2.border_secondary,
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
      alignSelf: 'center',
      alignItems: 'center',
      marginVertical: 4,
      height: 105,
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
    newCardDetailsSec: {
      backgroundColor: AppStylesV2.background_light,
      paddingTop: 15,
      paddingBottom: 13,
      paddingHorizontal: 12,
      borderRadius: AppStylesV2.border_radius,
      flex: 2,
    },
  });

export default style;
