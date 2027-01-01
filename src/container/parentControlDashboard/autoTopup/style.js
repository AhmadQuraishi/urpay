import {StyleSheet} from 'react-native';

export const dashboardButton = StyleSheet.create({
  container: {
    marginTop: 15,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    width: '47%',
  },
  icon: {marginEnd: 17},
});

export const modalStyle = (AppStylesV2) =>
  StyleSheet.create({
    headerTitle: {
      textAlign: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    footerButtonContainer: {
      paddingBottom: 20,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    footerButton: {
      marginBottom: 20,
    },
    slider: {
      backgroundColor: AppStylesV2.background_light,
    },
    headerTitleContainer: (activeStep) => ({
      marginHorizontal: 40,
      marginVertical: 20,
      marginBottom: activeStep == 0 ? 20 : 30,
    }),
    flow: {
      height: '100%',
    },
  });

export const amountStyle = (AppStylesV2) =>
  StyleSheet.create({
    pageContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    amountText: {
      flexDirection: 'row',
    },
    currencyLabel2: {
      marginTop: 20,
      color: AppStylesV2.content_heading,
    },
    keyboardContainer: {
      width: '100%',
      alignItems: 'center',
    },
    limitContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 5,
    },
    limitOuterContainer: {
      marginHorizontal: 10,
      width: '90%',
      marginBottom: 20,
    },
    limitKeyboardContainer: {
      width: '100%',
      alignItems: 'center',
      marginTop: 50,
    },
  });

export const formStyle = (AppStylesV2) =>
  StyleSheet.create({
    pageContainer: {
      flexDirection: 'column',
      flex: 1,
      width: '100%',
      paddingHorizontal: AppStylesV2.page_padding,
    },
    durationRadio: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    radioContainer: {
      justifyContent: 'space-between',
      height: 75,
    },
    timeContainer: {
      marginVertical: 20,
    },
    applyToMembersContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    radioBorder: {borderColor: AppStylesV2.secondary_yellow, borderWidth: 1},
    radioFill: {
      backgroundColor: AppStylesV2.secondary_yellow,
      borderRadius: 50,
      width: '100%',
      height: '100%',
    },
  });

export const memberItemStyle = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 5,
      borderColor: AppStylesV2.secondary_yellow,
      paddingHorizontal: 0,
      paddingVertical: 6,
    },
    rowsContainer: {
      flex: 1,
      flexDirection: 'column',
      marginStart: 10,
      paddingEnd: 20,
    },
    checkboxContainer: {
      marginStart: 'auto',
      alignItems: 'flex-end',
    },
  });

export const confirmationStyle = (AppStylesV2) =>
  StyleSheet.create({
    pageContainer: {},
    detailsContainer: {
      marginTop: 50,
      paddingHorizontal: AppStylesV2.page_padding,
    },
  });
