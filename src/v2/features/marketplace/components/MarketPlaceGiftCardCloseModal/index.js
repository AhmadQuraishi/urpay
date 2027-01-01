// @flow

import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';

import * as React from 'react';
import {useImperativeHandle} from 'react';
import {View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import Text from 'src/components/TextV2/TextV2';
import Button from 'src/components/ButtonV2';
import type {MarketPlaceGiftCardCloseModalProps} from './types';
import {useTranslation} from 'react-i18next';
import style from './styles';
import {useStyle} from 'src/Theme/useStyle';
import {AppStylesV2} from '../../../../../AppV2.style.ts';
import {useNavigation} from '@react-navigation/core';
import MarketPlaceRoutesList from '../../routes/RoutesList';

const MarketPlaceGiftCardCloseModal: React$AbstractComponent<any, any> =
  React.forwardRef(
    (props: MarketPlaceGiftCardCloseModalProps, ref): React.Node => {
      const styles = useStyle(style);
      const {t} = useTranslation();
      const exitPageRef = React.useRef(null);
      const navigation = useNavigation();
      const exitPage = () => {
        navigation.navigate(MarketPlaceRoutesList.CART);
      };
      useImperativeHandle(ref, () => ({
        openModal: () => exitPageRef.current?.open?.(),
        closeModal: () => exitPageRef.current?.close?.(),
      }));

      return (
        <SliderModalV2
          
          ref={exitPageRef}
          header={undefined}
          maxHeight={416}>
          <View
            
            style={styles.container}>
            <IconsV2
              
              name={'WarningNoFill'}
              width={80}
              height={80}
              style={{color: AppStylesV2.content_action}}
            />
          </View>
          <View
            
            style={{padding: 20}}>
            <Text
              
              size={'24'}
              weight={'regular'}
              align={'center'}
              style={{}}>
              {t('GiftTyps.Exit.Title')}
            </Text>
            <Text
              
              size={'16'}
              weight={'regular'}
              align={'center'}
              style={styles.title}>
              {t('GiftTyps.Exit.Description')}
            </Text>
            <Button
              type={'secondary'}
              size={'large'}
              label={t('Cancel.Button')}
              action={() => exitPageRef.current?.close?.()}
              style={styles.mb8}
            />
            <Button
              size={'large'}
              type={'primary'}
              label={t('Exit.Button')}
              action={() => {
                props?.exitPage() || exitPage();
                exitPageRef.current?.close?.();
              }}
            />
          </View>
        </SliderModalV2>
      );
    }
  );

export default MarketPlaceGiftCardCloseModal;
