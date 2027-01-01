import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
  mainContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: {width: 1, height: 2},
    shadowRadius: 5,
    elevation: 1,
  },
  insideContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  editIcon: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    top: 34,
    left: 34,
    borderRadius: 20,
    width: 26,
    height: 26,
  },
});

export default style;
