import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    main: {
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      backgroundColor: AppStylesV2.background_light,
      marginTop: -20,
      paddingHorizontal: AppStylesV2.page_padding,
      paddingTop: 30,
      paddingBottom: AppStylesV2.tabs_height,
      flex: 1,
    },
    profileHeaderContainer: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    profileHeaderLabel: {
      color: AppStylesV2.content_inverted,
    },
    itemContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: 5,
      borderBottomWidth: 1,
      borderBottomColor: AppStylesV2.border_default,
      paddingBottom: 10,
    },
    deleteButton: {
      borderColor: AppStylesV2.content_negative,
    },
  });

export default style;
