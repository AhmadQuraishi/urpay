// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useDispatch} from 'react-redux';

import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {useTranslation} from 'react-i18next';
import {
  SliderModalTitle,
  SliderModalV2,
} from 'src/components/SliderModalV2/sliderModalV2';
import {Animated, TouchableOpacity, View} from 'react-native';
import Text from 'src/components/Text';
import {Dashboard_HeaderText} from 'src/container/dashboard/headerText';
import Icon from 'src/components/IconsV2';
import style from './style';
import {Util} from 'urpay/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Button from 'src/components/ButtonV2';
import {AppStylesV2} from 'src/AppV2.style';

export const ClearCart: * = React.forwardRef((props: Props, ref): * => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const modalRef = React.useRef();

  React.useImperativeHandle(ref, () => ({
    close: close,

    open: open,
  }));

  const open = () => {
    modalRef.current.open();
  };

  const close = () => {
    modalRef.current.close();
  };
  const remove = () => {
    // modalRef.current.close();
    props.removeCart();
    modalRef.current.close();
  };

  const cancel = () => {
    modalRef.current.close();
  };

  return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.d30db7b2-0463-45c1-b943-1f410310ef43')}
        ref={modalRef}
        onClose={() => {}}
        closeClickOutSide={true}
        // avoidKeyboard={true}
        snapPoint={400}
        style={{padding: 16, marginBottom: AppStylesV2.tabs_height}}
        bgColor={AppStylesV2.background_light}>
        <View
          {...getTestId('View.409c3b72-edfd-4f93-a678-f97820f81f99')}
          style={{display: 'flex', alignItems: 'center'}}>
          <Icon
            {...getTestId('Icon.ceefb723-3c7e-41ef-b768-e288efd22a61')}
            name={'Warning2'}
            width={92.3}
            height={92.3}
            fill={AppStylesV2.primary}
          />

          <Text
            {...getTestId('Text.363ecd56-0410-417d-8f33-63501ed1706e')}
            size={8}
            style={{marginTop: 37, color: AppStylesV2.background_dark}}
            weight={'bold'}>
            {t('foodPickup.clearCart')}
          </Text>
          <Text
            {...getTestId('Text.3567e714-d7f1-48b4-96dc-14b04167bf55')}
            size={6}
            style={{marginTop: 14, color: AppStylesV2.secondary_color_5}}>
            {t('foodPickup.areYouSureYouWantToClearCart')}
          </Text>
          <View
            {...getTestId('View.aa5c2f28-29c8-4fa8-9306-512371509d86')}
            style={{
              width: '90%',
              height: 150,
              justifyContent: 'space-evenly',
            }}>
            <Button
              label={t('foodPickup.noThanks')}
              action={cancel}
              type={'secondary'}
              size="large"
            />
            <Button
              label={t('foodPickup.clearCart')}
              action={remove}
              type={'primary'}
              size="large"
            />
          </View>
        </View>
      </SliderModalV2>
    </>
  );
});
