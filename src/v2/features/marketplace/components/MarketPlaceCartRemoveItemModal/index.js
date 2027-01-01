// @flow

import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';

import * as React from 'react';
import {useImperativeHandle} from 'react';
import {View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import Button from 'src/components/ButtonV2';
import type {MarketPlaceCartRemoveItemModalProps} from './types';
import {useTranslation} from 'react-i18next';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';

const MarketPlaceCartRemoveItemModal: React$AbstractComponent<any, any> =
  React.forwardRef(
    ({removeCartItem, index}: MarketPlaceCartRemoveItemModalProps, ref) => {
      const styles = useStyle(style);
      const {t} = useTranslation();
      const removeRef = React.useRef(null);

      useImperativeHandle(ref, () => ({
        openModal: () => removeRef.current?.open?.(),
        closeModal: () => removeRef.current?.close?.(),
      }));

      return (
        <SliderModalV2
          
          ref={removeRef}
          header={undefined}
          maxHeight={416}>
          <View
            
            style={styles.container}>
            <IconsV2
              
              name={'CrossCircle'}
              width={80}
              height={80}
            />
          </View>
          <View
            
            style={{padding: 20}}>
            <Text
              
              size={'24'}
              weight={'regular'}
              align={'center'}
              style={{}}>
              {t('Digitals.Remove.Title', 'Remove Item')}
            </Text>
            <Text
              
              size={'16'}
              weight={'regular'}
              align={'center'}
              style={styles.title}>
              {t(
                'Digitals.Remove.Description',
                'Are you sure you want to remove this Item ?',
              )}
            </Text>
            <Button
              type={'secondary'}
              size={'large'}
              label={t('NoThanks.Button', 'No, thanks')}
              action={() => removeRef.current?.close?.()}
              style={styles.mb8}
            />
            <Button
              size={'large'}
              type={'primary'}
              label={t('RemoveItem.Button', 'Remove Item')}
              action={() => {
                removeCartItem();
                removeRef.current?.close?.();
              }}
            />
          </View>
        </SliderModalV2>
      );
    },
  );

export default MarketPlaceCartRemoveItemModal;
