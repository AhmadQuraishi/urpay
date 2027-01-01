import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View} from 'react-native';

const QRcodeFinder = (props) => {
  const getSizeStyles = () => {
    return {
      width: props.width,
      height: props.height,
    };
  };
  return (
    <View
      {...getTestId('View.28d4d7a3-40c4-4712-92e1-c79ca7d1556a')}
      style={[styles.container]}>
      <View
        {...getTestId('View.bae3b744-db41-4697-8818-378414a58324')}
        style={[styles.finder, getSizeStyles()]}>
        <View
          {...getTestId('View.b57d453c-bbb8-495a-8cd1-b845ee60ed59')}
          style={[
            {borderColor: props.borderColor},
            styles.topLeftEdge,
            {
              borderLeftWidth: props.borderWidth,
              borderTopWidth: props.borderWidth,
            },
          ]}
        />
        <View
          {...getTestId('View.40d96c85-4e69-455f-9a6c-b44cfcd7b92b')}
          style={[
            {borderColor: props.borderColor},
            styles.topRightEdge,
            {
              borderRightWidth: props.borderWidth,
              borderTopWidth: props.borderWidth,
            },
          ]}
        />
        <View
          {...getTestId('View.aa128bd7-6868-4c4a-bdbd-7bc6299fbe7e')}
          style={[
            {borderColor: props.borderColor},
            styles.bottomLeftEdge,
            {
              borderLeftWidth: props.borderWidth,
              borderBottomWidth: props.borderWidth,
            },
          ]}
        />
        <View
          {...getTestId('View.4008cdb1-7238-4926-8dcc-9e87b5e9341b')}
          style={[
            {borderColor: props.borderColor},
            styles.bottomRightEdge,
            {
              borderRightWidth: props.borderWidth,
              borderBottomWidth: props.borderWidth,
            },
          ]}
        />
      </View>
    </View>
  );
};

export default QRcodeFinder;

var styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  finder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  topLeftEdge: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 29,
    height: 29,
    borderTopLeftRadius: 22,
  },
  topRightEdge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 29,
    height: 29,
    borderTopRightRadius: 22,
  },
  bottomLeftEdge: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 29,
    height: 29,
    borderBottomLeftRadius: 22,
  },
  bottomRightEdge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 29,
    height: 29,
    borderBottomRightRadius: 22,
  },
});
