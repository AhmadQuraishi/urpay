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

const RemoveLocationModal = React.forwardRef(({removeItem}, ref): * => {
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
    removeItem(item);
    modalRef.current.close();
  };

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.66f2e4cd-1bb2-490d-883a-5b06be10c2aa')}
      ref={modalRef}
      closeClickOutSide={true}
      snapPoint={420}
      bgColor={AppStylesV2.background_light}>
      <View
        {...getTestId('View.8d1928bb-3b82-4921-85fd-840899948b42')}
        style={styles.container}>
        <Icon
          {...getTestId('Icon.0a674815-ea3f-4b78-a11b-5499ac88e72c')}
          name={'CrossCircle'}
          width={80}
          height={80}
        />
        <Text
          {...getTestId('Text.da2440ed-a679-4fc3-a5b1-bd08c4d68c15')}
          size={8}
          align={'center'}
          color={AppStylesV2.background_dark}
          style={styles.removeItem}
          weight={'bold'}>
          {t('FoodPickup.Delete.Title')}
        </Text>
        <Text
          {...getTestId('Text.eeb13a44-10ac-40fb-a4aa-88b56d2c3acb')}
          size={6}
          align={'center'}
          color={AppStylesV2.secondary_color_5}>
          {t('FoodPickup.Delete.Description').replace(
            '{{locationName}}',
            item.name
          )}
        </Text>
        <View
          {...getTestId('View.fe0fc9ec-211a-48fb-b3ec-67915ffcb329')}
          style={styles.actionsContainer}>
          <Button
            label={t('NoThanks.Button')}
            action={debounce(close, 500, {leading: true, trailing: false})}
            type={'secondary'}
            size="large"
          />
          <Button
            label={t('DeleteLocation.Button')}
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

export default RemoveLocationModal;
