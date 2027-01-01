import {StyleSheet} from 'react-native';

const height = 56;
const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
      height: height,
      overflow: 'hidden',
      backgroundColor: AppStylesV2.background_light_10,
      borderRadius: AppStylesV2.border_radius,
      padding: 4,
    },
    itemContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: AppStylesV2.border_radius,
    },
    itemText: {
      color: AppStylesV2.content_inverted,
    },
  });

export default style;
