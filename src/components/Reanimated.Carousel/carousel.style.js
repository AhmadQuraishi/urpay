import {StyleSheet} from 'react-native';

export default (props) =>
  StyleSheet.create({
    contentContainerParallax: {
      flexGrow: 1,
      justifyContent: 'center',
      paddingHorizontal: 16,
      marginVertical: 5,
      // marginVertical: 8
    },
    contentContainer: {},
    animatedCell: {
      justifyContent: 'center',
      alignItems: 'center',
      width: props.itemWidth || props.width,
      height: props.itemHeight || props.height,
    },
    cell: {
      justifyContent: 'center',
      width: props.itemWidth || props.width,
      height: props.itemHeight || props.height,
    },
  });
