//@flow
import * as React from 'react';
import {startTransition, useEffect, useRef} from 'react';
import {
  Animated,
  Easing,
  PanResponder,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {useSelector} from 'react-redux';

import {getToastConfig} from 'src/redux/redux.selectors/toast.selector';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import getTestId from 'src/util/getTestId';
import type {ToastType} from 'src/redux/types';

import IconsV2 from '../../IconsV2';
import Text from '../../TextV2';
import styles from '../styles';

type Props = {
  style?: any,
  isParent?: boolean,
  onClose: () => void,
  display: boolean,
};
const ToastError = (props: Props): React.Node => {
  const {onClose, display} = props;

  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const _animationValue = useRef(new Animated.Value(0)).current;
  const _panState = useRef(new Animated.ValueXY({x: 0, y: 0})).current;

  const toastState: ToastType = useSelector(getToastConfig);

  const _timeOutVar = useRef<any>(null);
  const viewHeight = 66;

  useEffect(() => {
    if (toastState !== null && display) {
      _animationValue.setValue(0);
      Animated.timing(_animationValue, {
        toValue: 1,
        easing: Easing.in(Easing.elastic(2)),
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        _timeOutVar.current = setTimeout(() => {
          Animated.timing(_animationValue, {
            toValue: 0,
            easing: Easing.out(Easing.elastic(2)),
            duration: 500,
            useNativeDriver: true,
          }).start(() => {
            try {
              startTransition(() => {
                onClose();
              });
            } catch (e) {
              console.error('Animated Value', e);
            }
          });
        }, 4000);
      });
    }
  }, [toastState, display]);

  const close = () => {
    clearTimeout(_timeOutVar.current);
    Animated.timing(_animationValue, {
      toValue: 0,
      easing: Easing.out(Easing.elastic(2)),
      duration: 500,
      useNativeDriver: true,
    }).start(() => {
      onClose();
    });
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (evt, gestureState) => {
        if (gestureState.dy < 0) {
          // Allow only upward movement
          _panState.setValue({x: 0, y: gestureState.dy});
        }
      },
      onPanResponderRelease: (evt, gestureState) => {
        const dismissThreshold = -viewHeight / 2;

        if (gestureState.dy < dismissThreshold) {
          Animated.timing(_animationValue, {
            toValue: 0,
            easing: Easing.out(Easing.cubic),
            duration: 700,
            useNativeDriver: true,
          }).start(() => {
            onClose();
            _panState.setValue({x: 0, y: 0});
          });
        } else {
          // If the swipe is insignificant,
          // return to original position
          Animated.spring(_panState, {
            toValue: {x: 0, y: 0},
            friction: 7,
            tension: 40,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  const getLayout = React.useCallback(() => {
    //
  }, []);

  return (
    <View style={style.container}>
      {props.isParent === true && toastState?.showInParent ? (
        <Animated.View
          onLayout={getLayout}
          style={[
            props.style,
            style.toastContainer,
            {
              top: 50,
              opacity: _animationValue,
              transform: [
                {
                  translateY: Animated.add(
                    _panState.y,
                    _animationValue.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-viewHeight, 0],
                    })
                  ),
                },
              ],
            },
          ]}
          {...panResponder.panHandlers}>
          <View
            style={[
              style.toastView,
              {
                backgroundColor:
                  toastState?.status === 'success'
                    ? AppStylesV2.background_positive
                    : AppStylesV2.background_negative,
              },
              {
                minHeight: viewHeight,
              },
            ]}>
            <View style={style.iconContainer}>
              <IconsV2
                name={
                  toastState?.status === 'success' ? 'TickCircle' : 'Danger'
                }
                width={16}
                height={16}
                fill={AppStylesV2.content_inverted}
              />
            </View>
            <Text
              {...getTestId('notification-message')}
              size={'14'}
              weight={'light'}
              style={style.text}>
              {toastState?.message || ''}
            </Text>
            <TouchableOpacity
              {...getTestId('notification-icon')}
              onPress={close}>
              <IconsV2
                name={'CloseCircle'}
                width={20}
                height={20}
                fill={AppStylesV2.content_inverted}
              />
            </TouchableOpacity>
          </View>
        </Animated.View>
      ) : null}
      {props.isParent === false && toastState?.showInParent === false ? (
        <Animated.View
          onLayout={getLayout}
          style={[
            props.style,
            style.toastContainer,
            {
              bottom: 50,
              opacity: _animationValue,
              transform: [
                {
                  translateY: Animated.add(
                    _panState.y,
                    _animationValue.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-viewHeight, 0],
                    })
                  ),
                },
              ],
            },
          ]}
          {...panResponder.panHandlers}>
          <View
            style={[
              style.toastView,
              {
                backgroundColor:
                  toastState?.status === 'success'
                    ? AppStylesV2.background_positive
                    : AppStylesV2.background_negative,
              },
              {
                height: viewHeight,
              },
            ]}>
            <View style={style.iconContainer}>
              <IconsV2
                name={
                  toastState?.status === 'success' ? 'TickCircle' : 'Danger'
                }
                width={16}
                height={16}
                fill={AppStylesV2.content_inverted}
              />
            </View>
            <Text
              {...getTestId('notification-message')}
              size={'14'}
              weight={'light'}
              style={style.text}>
              {toastState ? toastState?.message : ''}
            </Text>
            <TouchableWithoutFeedback
              {...getTestId('notification-icon')}
              onPress={close}>
              <IconsV2
                name={'CloseCircle'}
                width={16}
                height={16}
                fill={AppStylesV2.content_inverted}
              />
            </TouchableWithoutFeedback>
          </View>
        </Animated.View>
      ) : null}
    </View>
  );
};

export default ToastError;
