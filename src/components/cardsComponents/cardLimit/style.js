import {StyleSheet} from 'react-native';

const style = StyleSheet.create({
  mainContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  progressBarMainContainer: {
    width: '100%',
    height: 5,
    overflow: 'hidden',
    borderRadius: 5,
  },
  progressBar: {
    height: '100%',
    borderRadius: 5,
  },
});

export default style;
