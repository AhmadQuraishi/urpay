import {StyleSheet} from 'react-native';

import {BOX_SIZE} from 'src/features/transactionsGame/screens/game/constants';
import languageUtil from 'src/util/languageUtil';

const styles = StyleSheet.create({
  box: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    overflow: 'visible',
  },
  lottieContainer: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lottie: {
    width: BOX_SIZE,
    height: BOX_SIZE,
  },
  percentage: {
    flexDirection: languageUtil.isRTL() ? 'row-reverse' : 'row',
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    left: 0,
    right: 0,
    bottom: BOX_SIZE / 4 - 18,
  },
  text: {
    fontSize: 15,
    fontWeight: 'bold',
    color: 'white',
    zIndex: 1,
  },
  amount: {
    marginTop: -10,
  },
  glow: {
    width: BOX_SIZE * 0.45,
    height: BOX_SIZE * 0.7,
    position: 'absolute',
    backgroundColor: 'white',
    shadowColor: 'white',
    shadowOpacity: 0.75,
    shadowRadius: 36,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    elevation: 22,
  },
});

export default styles;
