import * as React from 'react';
import {StyleSheet, Dimensions, View} from 'react-native';

const style = StyleSheet.create({
  gradientContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    zIndex: 100,
  },
  mainContainer: {
    backgroundColor: '#F9FAFC',
    flex: 1,
  },
  gradient: {
    width: '100%',
    height: '100%',
  },
  loadHolder: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  listHolder: {
    position: 'absolute',
    bottom: 50,
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerLocationHolder: {
    width: 56,
    height: 56,
    backgroundColor: 'white',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default style;
