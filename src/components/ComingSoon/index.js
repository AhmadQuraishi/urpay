// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, TouchableOpacity, Animated} from 'react-native';
import {Modalize} from 'react-native-modalize';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';

import styles from './style';
import {SliderModal} from '../SliderModal';
import {GradientContainer} from '../GradientContainer';
import Icon from '../Icons';
import Text from '../Text';
import LottieView from '../LottieView';

import {SetComingSoon} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {};
export const ComingSoon = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const modalRef = React.useRef<Modalize>(null);

  const onClose = () => {
    modalRef.current.onClose();
  };

  const onClosedFinished = () => {
    dispatch(SetComingSoon(false));
  };

  return (
    <SliderModal
      {...getTestId('SliderModal.afb472e9-2941-4208-8fc7-ef60699f337d')}
      ref={modalRef}
      onClose={onClosedFinished}
      isModal={true}
      closeOnClickOutside={true}
      showClose={true}
      heightSizes={[350]}
      selectedHeightIndex={1}
      titleContainerStyle={{backgroundColor: 'transparent'}}>
      <View
        {...getTestId('View.1aefca96-b5c6-406c-9fbd-fb408c987ca6')}
        style={{height: 350}}>
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.a5adcb0f-a85a-489f-9bdc-a959abf83362'
          )}
          onPress={onClose}
          hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}
          style={style.closeIcon}>
          <Icon
            {...getTestId('Icon.4e542159-73ab-41d5-85d8-426b3475236e')}
            name={'Cancel'}
            width={20}
            height={20}
            fill={AppStylesV2.content_inverted}
          />
        </TouchableOpacity>
        <GradientContainer
          {...getTestId(
            'GradientContainer.8bb74525-141a-4464-9763-e5e976e917bd'
          )}
          colors={AppStylesV2.gradiant_color_1}
          style={style.bodyContainer}>
          <Text
            {...getTestId('Text.c476df22-1bc0-44c3-9ccd-73c3c89f34f7')}
            style={style.titleText}
            weight={'bold'}
            size={10}>
            {t('general.comingSoon')}
          </Text>
          <Text
            {...getTestId('Text.23aa4a48-2d72-4c12-8bc1-27e839c8efca')}
            style={style.messageText}
            weight={'regular'}
            size={6}>
            {t('general.messages.9')}
          </Text>
          <Animated.View
            {...getTestId('Animated.View.26bce6e2-ac73-4f44-bf8a-16e219f4b899')}
            style={style.animationView}>
            <LottieView
              {...getTestId('LottieView.2b48f622-3f25-4386-8984-1f86d218d7ba')}
              name={'Animation_ComingSoon'}
              fill={AppStylesV2.content_inverted}
            />
          </Animated.View>
        </GradientContainer>
      </View>
    </SliderModal>
  );
};
