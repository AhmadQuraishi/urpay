// @flow

import getTestId from 'urpay/utils/getTestId';
import {debounce} from 'lodash';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {View, StyleSheet} from 'react-native';

import Button from 'src/components/ButtonV2';
import Icon from 'src/components/IconsV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import Text from 'src/components/Text';
import {AppStylesV2} from 'src/AppV2.style';

const ClearCartModal = ({setItems}, ref) => {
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

  const removeCart = () => {
    //when you set items to an empty array it clears the cart
    setItems([]);
    modalRef.current.close();
  };

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.167e7cf4-b2c4-40f8-bb09-4f8277ed7717')}
      ref={modalRef}
      closeClickOutSide={true}
      snapPoint={420}
      bgColor={AppStylesV2.background_light}>
      <View
        {...getTestId('View.265a0a9d-dfbd-4b28-a928-18ffdaa8d79e')}
        style={styles.container}>
        <Icon
          {...getTestId('Icon.a9253e96-9c48-414e-86e8-ccecce60c93a')}
          name={'Warning2'}
          width={88}
          height={88}
          fill={AppStylesV2.primary}
        />
        <Text
          {...getTestId('Text.dbb1179b-9bc7-4be8-9aef-2aa68c544941')}
          size={8}
          align={'center'}
          color={AppStylesV2.background_dark}
          style={styles.clearCart}
          weight={'bold'}>
          {t('foodPickup.clearCart')}
        </Text>
        <Text
          {...getTestId('Text.2cb4a900-ac19-4517-b76f-37da5a2a0e26')}
          size={6}
          align={'center'}
          color={AppStylesV2.secondary_color_5}>
          {t('foodPickup.areYouSureYouWantToClearCart')}
        </Text>
        <View
          {...getTestId('View.58c3f61f-e094-427b-a265-17b631d85828')}
          style={styles.buttonsContainer}>
          <Button
            label={t('foodPickup.noThanks')}
            action={debounce(close, 500, {
              leading: true,
              trailing: false,
            })}
            type={'secondary'}
            size="large"
          />
          <Button
            label={t('foodPickup.clearCart')}
            action={debounce(removeCart, 500, {
              leading: true,
              trailing: false,
            })}
            type={'primary'}
            size="large"
          />
        </View>
      </View>
    </SliderModalV2>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: AppStylesV2.page_padding,
  },
  clearCart: {
    marginVertical: AppStylesV2.page_padding,
    color: AppStylesV2.background_dark,
  },
  buttonsContainer: {
    width: '100%',
    height: 150,
    justifyContent: 'space-evenly',
  },
});

export default React.forwardRef(ClearCartModal);
