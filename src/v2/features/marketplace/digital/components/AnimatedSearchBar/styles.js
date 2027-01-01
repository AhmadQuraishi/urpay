import {StyleSheet} from 'react-native';

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {},
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      // paddingHorizontal: AppStylesV2.page_padding,
      borderRadius: AppStylesV2.border_radius,
      ...AppStylesV2.shadow(),
      height: 48,
      backgroubndColor: 'red',
    },
    textHolder: {
      paddingStart: 6,
      paddingEnd: 18,
      flexDirection: 'row',
      alignItems: 'center',
    },
    fixedText: {
      textAlign: 'left',
      paddingEnd: 2,
    },
    animatedLabelsHolder: {
      flex: 1,
      minHeight: '100%',
      justifyContent: 'center',
    },
    animatedLabel: {
      position: 'absolute',
    },
  });
export default styles;
