import {StyleSheet} from 'react-native';

const style = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
    },
    circleView: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: AppStylesV2.button_primary,
      flexDirection: 'column',
      alignContent: 'center',
      marginVertical: 5,
      marginHorizontal: 5,
    },
    label: {
      marginVertical: 5,
    },
  });

export default style;

export const buttonSize = (size) => {
  const result = [style.circleView];
  if (size) {
    result.push({height: size, width: size, borderRadius: size / 2});
  }
  return result;
};
