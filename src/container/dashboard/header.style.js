import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
  mainContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  profileMovedPart: {
    position: 'absolute',
    bottom: 0,
    left: -1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textMovedPart: {
    position: 'absolute',
    bottom: 15,
    left: 100,
    zIndex: 1000,
  },
});

export default style;
