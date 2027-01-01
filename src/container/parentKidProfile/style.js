import {StyleSheet} from 'react-native';
import {hasNotch} from 'react-native-device-info';

const style = (AppStylesV2) =>
  StyleSheet.create({
    profileImgContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      marginTop: hasNotch() ? 30 : 0,
    },
    profileImgClass: {
      justifyContent: 'center',
      alignItems: 'center',
      height: 80,
      flexDirection: 'row',
    },
    header: {
      alignItems: 'center',
      minHeight: '20%',
      paddingTop: 20,
      paddingBottom: 40,
      backgroundColor: 'transparent',
    },
    row: {
      flexDirection: 'row',
      height: 60,
      alignItems: 'center',
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 10,
      marginBottom: 10,
      padding: 10,
    },

    cardContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottomColor: 'transparent',
      borderBottomWidth: 0.5,
      paddingTop: 10,
      marginLeft: 0,
    },
    eachCard: {
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-around',
    },

    card: {
      flex: 1,
      flexDirection: 'column',
      height: 140,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.background_light,
      borderRadius: 10,
      marginBottom: 0,
      padding: 4,
    },

    imgstyle: {
      borderRadius: 40,
      width: 80,
      height: 80,
    },
    nameRowContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 10,
      paddingLeft: 0,
      paddingRight: 5,
    },
    main: {
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      // backgroundColor: AppStylesV2.background_light,
      marginTop: 20,
      flex: 1,
    },
    mainContainer: {
      paddingBottom: 100,
      paddingHorizontal: 15,
    },
    headers: {
      fontWeight: '600',
      color: AppStylesV2.content_paragraph,
    },
    label: {
      color: AppStylesV2.new_color_52,
      marginHorizontal: 18,
    },
    subLabel: {
      color: AppStylesV2.content_paragraph,
    },
    mainUserName: {
      textAlign: 'center',
    },
    rowContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      // borderWidth: 0.5,
      marginVertical: 15,
      gap: 10,
    },
    mainRowContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    listContainer: {
      borderRadius: 10,
      marginBottom: AppStylesV2.page_padding,
      paddingTop: 18,
      backgroundColor: AppStylesV2.background_light,
      paddingHorizontal: 22,
    },
    limitContainer: {
      margin: AppStylesV2.page_padding,
      borderRadius: 10,
      paddingTop: 18,
      backgroundColor: AppStylesV2.background_light,
    },
    limitContainerStyle: {
      paddingHorizontal: 22,
    },
  });

export default style;
