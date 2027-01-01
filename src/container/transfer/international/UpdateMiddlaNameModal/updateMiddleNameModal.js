// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useCallback, useRef, useState} from 'react';
import {SliderModalV2} from '../../../../components/SliderModalV2/sliderModalV2';
import Icon from '../../../../components/Icons';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import {View} from 'react-native';
import Button from '../../../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import TextV2 from '../../../../components/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {PrivateRoutes as PRV_Routes} from 'src/routes/RoutesList';
import {useNavigation} from '@react-navigation/core';

type Props = {};
export const UpdateMiddleNameModal: * = React.forwardRef(
  (props: Props, ref): * => {
    const {AppStylesV2} = useTheme();
    const navigation = useNavigation();
    const {t} = useTranslation();
    const modalRef = useRef();
    const [contactItem, setContactItem] = useState();

    const open = (item) => {
      setContactItem(item);
      modalRef.current.open('top');
    };

    React.useImperativeHandle(ref, () => ({
      close: close,
      open: open,
    }));

    const close = React.useCallback(() => {
      modalRef.current.close();
    }, []);

    const navigateEdit = useCallback(() => {
      close();
      navigation.navigate(
        PRV_Routes.REMITTANCE.EDIT_INTERNATIONAL_BENEFICIARY,
        {
          beneficiaryDetails: contactItem,
          onSuccess: props.refreshBeneficiaries,
        },
      );
    }, [close, contactItem, navigation, props.refreshBeneficiaries]);

    return (
      <SliderModalV2
        {...getTestId('SliderModalV2.a9eceda0-9e0c-4160-acb9-fe0bd5f8828a')}
        ref={modalRef}
        snapPoint={600}
        maxHeight={550}
        autoCalculateHeight={true}
        style={{
          backgroundColor: AppStylesV2.background_default,
        }}>
        <View
          {...getTestId('View.e70b178f-2f9c-4d3f-8940-eab41764b807')}
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            flex: 1,
            marginTop: 30,
            marginHorizontal: 0,
          }}>
          <Icon
            {...getTestId('Icon.7e30bf8f-a791-4576-8281-25272b7f2831')}
            name={'Info'}
            width={90}
            height={90}
            fill={AppStylesV2.primary}
          />
          <View
            {...getTestId('View.fecfcf9e-b75a-4bbd-9df8-d7c5655b6803')}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              paddingVertical: 15,
            }}>
            <TextV2
              {...getTestId('TextV2.e0061676-c7c5-4196-9dc7-1097d5a6d9c6')}
              size={24}
              weight={'bold'}
              color={AppStylesV2.content_heading}
              style={{marginBottom: 15, textAlign: 'center'}}>
              {t('IntTransfer.NameVer.Title')}
            </TextV2>
            <TextV2
              {...getTestId('TextV2.731f490f-d371-4bc1-84b8-5a5b71aec49b')}
              size={16}
              weight={'light'}
              color={AppStylesV2.content_paragraph}
              style={{textAlign: 'center', paddingHorizontal: 12}}>
              {t('IntTransfer.NameUpdate.Des')}
            </TextV2>
          </View>
          <View
            {...getTestId('View.5e8d3016-9ed1-46fc-8c4f-b6487e3dabcd')}
            style={{width: '100%', paddingHorizontal: 16}}>
            <Button
              label={t('general.later')}
              action={close}
              type={'secondary'}
            />
            <PageSpace
              {...getTestId('PageSpace.6cf00c84-2003-41ca-a2bd-0c591f79f0e6')}
              size={8}
            />
            <Button
              label={t('general.update')}
              action={navigateEdit}
              type={'primary'}
            />
          </View>
        </View>
      </SliderModalV2>
    );
  }
);
