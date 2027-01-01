// @flow

import getTestId from 'urpay/utils/getTestId';
import {debounce} from 'lodash';
import React, {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {View, StyleSheet} from 'react-native';

import Button from 'src/components/ButtonV2';
import Icon from 'src/components/IconsV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import Text from 'src/components/Text';
import {AppStylesV2} from 'src/AppV2.style';

const RemoveItemModal = React.forwardRef(({removeItem}, ref): * => {
  const {t, i18n} = useTranslation();
  const [item, setItem] = useState({});
  const modalRef = React.useRef();

  React.useImperativeHandle(ref, () => ({
    close: close,
    open: open,
  }));

  const open = (itemToRemove) => {
    setItem(itemToRemove);
    modalRef.current.open();
  };

  const close = () => {
    modalRef.current.close();
  };
  const remove = () => {
    removeItem();
    modalRef.current.close();
  };

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.bbdf8042-40b4-485c-ba88-1276cb28651e')}
      ref={modalRef}
      closeClickOutSide={true}
      snapPoint={420}
      bgColor={AppStylesV2.background_light}>
      <View
        {...getTestId('View.e705c90a-ef1e-417f-9d8b-b48d90ab9f78')}
        style={styles.container}>
        <Icon
          {...getTestId('Icon.54d7e8ab-f1fa-4863-be56-e6a549cffc8f')}
          name={'CrossCircle'}
          width={80}
          height={80}
        />
        <Text
          {...getTestId('Text.bc087671-f468-4d97-9c6d-459366d4105f')}
          size={8}
          align={'center'}
          color={AppStylesV2.background_dark}
          style={styles.removeItem}
          weight={'bold'}>
          {t('foodPickup.removeItem')}
        </Text>
        <Text
          {...getTestId('Text.f6f78b60-153f-49ea-a681-f1d21068cc0c')}
          size={6}
          align={'center'}
          color={AppStylesV2.secondary_color_5}>
          {t('foodPickup.areYouSureYouWantToRemove')}{' '}
          {i18n.language === 'ar' ? `${item?.name_ar}?` : `${item?.name}؟`}
        </Text>
        <View
          {...getTestId('View.e22e5109-25cb-4dff-b63d-6c37fae0bd59')}
          style={styles.actionsContainer}>
          <Button
            label={t('foodPickup.noThanks')}
            action={debounce(close, 500, {leading: true, trailing: false})}
            type={'secondary'}
            size="large"
          />
          <Button
            label={t('foodPickup.yesRemove')}
            action={debounce(remove, 500, {leading: true, trailing: false})}
            type={'primary'}
            size="large"
          />
        </View>
      </View>
    </SliderModalV2>
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: AppStylesV2.page_padding,
  },
  removeItem: {
    marginVertical: AppStylesV2.page_padding,
    color: AppStylesV2.background_dark,
  },
  actionsContainer: {
    width: '100%',
    height: 150,
    justifyContent: 'space-evenly',
  },
});

export default RemoveItemModal;
