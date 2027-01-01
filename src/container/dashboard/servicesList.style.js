import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      width: '100%',
      paddingTop: 15,
      paddingHorizontal: 15,
      backgroundColor: AppStylesV2.background_light,
    },
    itemContainer: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 19,
    },
    label: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    leftIcon: {
      marginRight: 17.5,
    },
  });

export default style;
