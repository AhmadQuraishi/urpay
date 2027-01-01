import {StyleSheet} from 'react-native';

//@flow
export const styles = (AppStylesV2, size, selectedPoint) => {
  return StyleSheet.create({
    container: {
      width: size,
      height: size,
      borderRadius: size / 2,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 8,
      borderWidth: 2,
      borderColor: AppStylesV2.border_default,
    },
    selectedContainer: {
      borderWidth: 4,
      borderColor: AppStylesV2.border_action,
    },
    point: {
      width: size - 4,
      height: size - 4,
      borderRadius: size / 2,
      zIndex: 1,
      transform: [{rotate: '140deg'}],
    },
    selectedPoint: {
      width: selectedPoint,
      height: selectedPoint,
      backgroundColor: AppStylesV2.primary,
    },
    opacityCoverStyle: {
      opacity: 0.15,
      backgroundColor: 'white',
      zIndex: 2,
    },
    opacityCoverCutStyle: {
      width: size,
      overflow: 'hidden',
    },
  });
};
