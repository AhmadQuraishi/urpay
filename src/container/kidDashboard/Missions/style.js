import {StyleSheet, Dimensions} from 'react-native';

const missionStyle = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      justifyContent: 'center',
      alignContent: 'center',
      ...AppStylesV2.shadow(),
      margin: 10,
    },
    cardContainer: {
      width: Dimensions.get('screen').width * 0.95,
      backgroundColor: AppStylesV2.background_light,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20,
    },
    cadHed: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    iconStatus: {
      width: 15,
      height: 15,
      borderRadius: 40,
      backgroundColor: AppStylesV2.background_light,
      borderStyle: 'solid',
      borderColor: AppStylesV2.border_default,
      borderWidth: 2,
      position: 'absolute',
      top: 27,
      left: 27,
    },
    imageContainer: {
      maxWidth: 18,
      maxHeight: 18,
      position: 'absolute',
      top: 25,
      left: 25,
    },
    bottomContainer: {
      width: Dimensions.get('screen').width * 0.95,
      backgroundColor: AppStylesV2.background_light,
      justifyContent: 'center',
      alignItems: 'center',
      borderBottomEndRadius: 20,
      ...AppStylesV2.shadow(),
      margin: 6,
      marginTop: 0,
    },
    underLine: {
      borderBottomColor: AppStylesV2.border_default,
      borderBottomWidth: 1,
      width: Dimensions.get('screen').width * 0.89,
    },
    filterContainer: {
      width: 75,
      height: 45,
      marginBottom: 10,
      overflow: 'hidden',
      marginHorizontal: 12,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    commentTitle: {
      alignSelf: 'flex-start',
    },
    statusContainer: {
      alignItems: 'center',
      paddingBottom: '15%',
    },
    EmptyPageContainer: {
      width: Dimensions.get('screen').width * 0.95,
      // backgroundColor: AppStylesV2.background_light,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 20,
      margin: 10,
      padding: 50,
    },

    options: {
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 10,
      height: 220,
      width: '90%',
      marginHorizontal: 20,
    },
    option: {
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: 18,
    },
    SelectImageTitle: {
      fontFamily: 'SF Pro',
      fontSize: 12,
      color: AppStylesV2.content_paragraph,
      marginVertical: 15,
      alignSelf: 'center',
    },
    title: {
      fontFamily: 'SF Pro',
      fontSize: 18,
      color: AppStylesV2.new_color_61,
    },
    cancelContainer: {
      marginTop: 10,
      marginBottom: 15,
      borderRadius: 10,
      backgroundColor: AppStylesV2.background_light,
      marginHorizontal: 20,
    },
  });

export default missionStyle;

export const modalStyle = (AppStylesV2) =>
  StyleSheet.create({
    headerTitle: {
      textAlign: 'center',
      paddingHorizontal: AppStylesV2.page_padding,
      marginTop: 22,
    },
    footerButtonContainer: {
      paddingBottom: 20,
      paddingHorizontal: AppStylesV2.page_padding,
    },
    footerButton: {
      marginTop: 10,
      marginBottom: 10,
      height: 60,
      borderRadius: 20,
      color: AppStylesV2.secondary_yellow,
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
    imageContainer: {
      height: 450,
      width: '90%',
      marginHorizontal: 20,
      marginTop: 15,
      borderRadius: 10,
    },
  });
