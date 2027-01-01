import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    headerText: {
      textAlign: 'center',
      flex: 1,
      width: 100,
    },
    absoluteContainer: {
      height: 46,
      flexDirection: 'row',
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: AppStylesV2.page_padding,
    },
    relativeContainer: {
      height: 46,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: AppStylesV2.page_padding,
    },
    iconContainer: {
      backgroundColor: AppStylesV2.header_action_icon_background,
      padding: 8,
      borderRadius: 50,
    },
    icon: {},
  });

export default styles;
