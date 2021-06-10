// @flow
import * as React from 'react';
import {Animated, View, Easing, I18nManager} from 'react-native';
import {PanGestureHandler, State} from 'react-native-gesture-handler';
import style from './style';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import {Util} from '../../util';
import Button from '../Button';
import {TxnConfirmationCalculations} from '../TxnConfirmationCalculations';

type Props = {
  placeholder: string,
  dragBgColor: string,
  bgColor: string,
  isDisabled: boolean,
  sliderBg?: string,
  onConfirm: () => Promise<any>, //reject the promise to return the slider to original position
};

export const ConfirmSlider = (props: Props): * => {
  const {t, i18n} = useTranslation();
  const [compWidth, setCompWidth] = React.useState(0);
  const buttonWidth = React.useRef(80).current;
  const _xTranslateAnimation = React.useRef(new Animated.Value(0)).current;

  //used to track the movement
  const onMove = () => {
    return Animated.event(
      [
        {
          nativeEvent: {
            translationX: _xTranslateAnimation,
          },
        },
      ],
      {useNativeDriver: false},
    );
  };

  //used to change the state
  const onStateChange = ({nativeEvent}) => {
    if (nativeEvent.oldState === State.ACTIVE) {
      const confirmRange = compWidth * 0.6;
      if (
        nativeEvent.translationX > confirmRange &&
        I18nManager.isRTL === false
      ) {
        Animated.spring(_xTranslateAnimation, {
          toValue: compWidth - buttonWidth,
          useNativeDriver: false,
        }).start(() => {
          onConfirm();
        });
      } else if (
        -nativeEvent.translationX > confirmRange &&
        I18nManager.isRTL === true
      ) {
        Animated.spring(_xTranslateAnimation, {
          toValue: compWidth - buttonWidth,
          useNativeDriver: false,
        }).start(() => {
          onConfirm();
        });
      } else {
        Animated.spring(_xTranslateAnimation, {
          toValue: 0,
          useNativeDriver: false,
        }).start();
      }
    }
  };

  const onLayoutReady = ({nativeEvent}) => {
    setCompWidth(nativeEvent.layout.width);
  };

  const onConfirm = async () => {
    try {
      await props.onConfirm();
    } catch (e) {
      //reset in case of failed
      _xTranslateAnimation.setValue(0);
    }
  };
  if (Util.Functions.IsIOS() === false) {
    return (
      <View style={{paddingVertical: 5}}>
        <Button
          isDisabled={props.isDisabled}
          label={props.placeholder || t('general.confirm')}
          action={props.onConfirm}
          type={'primary'}
          style={style.submitButton}
        />
      </View>
    );
  }

  return (
    <View
      onLayout={onLayoutReady}
      style={{
        width: '100%',
        alignItems: 'flex-end',
        opacity: props.isDisabled === true ? 0.5 : 1,
      }}>
      <Animated.View
        style={[
          style.mainContainer,
          {
            width: _xTranslateAnimation.interpolate({
              inputRange: [-compWidth, 0, compWidth],
              outputRange: [0, compWidth, 0],
              extrapolate: 'clamp',
            }),
          },
        ]}>
        <View
          style={{
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'absolute',
          }}>
          <Text
            size={4}
            weight={'bold'}
            numberOfLines={1}
            ellipsizeMode={'head'}
            style={{
              color: AppStyles.primary_color_3,
              position: 'absolute',
              paddingHorizontal: 10,
              backgroundColor: props.sliderBg,
              zIndex: 10,
            }}>
            {props.placeholder || t('topUp.swipeToConfirm')}
          </Text>
          <View
            style={{
              width: '100%',
              height: 4,
              borderRadius: 4,
              backgroundColor: AppStyles.base_color_6,
            }}
          />
        </View>
        <PanGestureHandler
          onGestureEvent={props.isDisabled === true ? undefined : onMove()}
          onHandlerStateChange={
            props.isDisabled === true ? undefined : onStateChange
          }>
          <Animated.View
            style={{
              width: 60,
              backgroundColor: props.sliderBg,
              height: '100%',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Icon
              name={'SliderIcon'}
              width={60}
              height={60}
              style={{
                transform: [
                  {
                    scaleX:
                      Util.Functions.GetLanguageDirection(i18n.language) ===
                      'rtl'
                        ? -1
                        : 1,
                  },
                ],
              }}
            />
          </Animated.View>
        </PanGestureHandler>
      </Animated.View>
    </View>
  );
};

ConfirmSlider.defaultProps = {
  dragBgColor: AppStyles.primary_color_2,
  bgColor: AppStyles.base_color_10,
  sliderBg: AppStyles.body_bg_color_4,
};
