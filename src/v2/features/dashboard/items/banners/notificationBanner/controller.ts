// @flow

import {useRef} from 'react';
import {Linking, Animated} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {setNotificationAlert} from 'urpay/redux/redux.actions';
import {getUserIsNotificationAlertShowing} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils/index';

const useController = () => {
  const dispatch = useDispatch();

  const animationRef = useRef<any>(new Animated.Value(1)).current;
  const {width} = useRef(Util.Functions.GetDeviceDimensions()).current;
  const isNotificationAlertShowing = useSelector(
    getUserIsNotificationAlertShowing
  );

  const enable = async () => {
    const {enabled} = await Util.Functions.CheckNotificationPermission(true);
    if (!enabled) {
      Linking.openSettings();
    }
  };

  const dismiss = () => {
    Animated.timing(animationRef, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start(() => {
      Util.Functions.LayoutAnimation('easeInEaseOut');
      dispatch(setNotificationAlert({isNotificationAlertShowing: false}));
    });
  };

  return {
    width,
    isNotificationAlertShowing,
    animationRef,
    dismiss,
    enable,
  };
};

export default useController;
