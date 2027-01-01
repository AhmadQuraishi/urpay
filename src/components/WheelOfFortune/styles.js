import {StyleSheet, Dimensions} from 'react-native';

const {width, height} = Dimensions.get('screen');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  innerContainer: {
    width: width,
    height: width,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginTop: 30,
    backgroundColor: 'transparent',
  },
  content: {},
  startText: {
    fontSize: 50,
    color: '#fff', /// used in a class componenet
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: {width: -1, height: 1},
    textShadowRadius: 10,
  },
  bottomBox: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    alignSelf: 'stretch',
    zIndex: 9,
    position: 'absolute',
    right: 0,
    left: 0,
    bottom: 0,
    width: '100%',
    backgroundColor: '#FFFFFF', /// used in a class componenet
  },
  input: {
    height: 0,
    alignSelf: 'center',
  },
  nextButtonContainer: {
    height: 56,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    borderRadius: 16,
    right: 0,
    left: 15,
    top: -28,
    width: width - 30,
    zIndex: 9,
    padding: 0,
    backgroundColor: '#FFFFFF', /// used in a class componenet
  },
  nextButton: {
    height: 56,
    flex: 1,
    alignSelf: 'stretch',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    width: width - 30,
  },
});
