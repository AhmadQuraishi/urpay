import {Dimensions} from 'react-native';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

export const getScreenHight = (percentage = 100) => {
  return (percentage / 100) * screenHeight;
};

export const getScreenWidth = (percentage = 100) => {
  return (percentage / 100) * screenWidth;
};

export const getScaleSize = (size) => {
  return (size * screenWidth) / 375;
};

const shortest = Math.min(screenWidth, screenHeight);

export const isSmallDevice = shortest <= 375;