// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';

import Text from '../../components/Text';
import Button from '../../components/ButtonV2';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';

import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';

type Props = {setAccept: any};

export const SendMoneyToInternationalBeneficiaryTermsAndCon: * =
  React.forwardRef((props: Props, ref): * => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const tAcModalRef = React.useRef<any>();
    const {height} = Util.Functions.GetDeviceDimensions();

    React.useImperativeHandle(ref, () => ({
      close: close,
      open: open,
    }));

    const open = () => {
      tAcModalRef.current.open('top');
    };

    const close = () => {
      tAcModalRef.current.close();
    };
    const closeAndAccept = () => {
      props.setAccept(true);
      tAcModalRef.current.close();
    };
    const closeAndDecline = () => {
      props.setAccept(false);
      tAcModalRef.current.close();
    };
    return (
      <SliderModalV2
        {...getTestId('SliderModalV2.1680eff6-839d-4510-bde6-9a1bbf636223')}
        ref={tAcModalRef}
        closeClickOutSide={true}
        onClose={() => {}}
        avoidKeyboard={true}>
        <View
          {...getTestId('View.049584ce-7a69-4865-94fc-b643c5be9711')}
          style={{
            // flex: 1,
            height: height / 1.4,
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 80,
          }}>
          <SuccessNewContainer
            {...getTestId(
              'SuccessNewContainer.4afba7f7-3fd4-4ac1-aba6-7f9cd3a9d75a'
            )}
            iconName={'AlertIcon'}
            message={t('beneficiaries.messages.disclaimerMsg')}
            title={t('beneficiaries.disclaimer')}
          />
          <View
            {...getTestId('View.7b8c3b06-b340-42dc-89a2-fb20f2931274')}
            style={{alignItems: 'center', width: '90%'}}>
            <Text
              {...getTestId('Text.de512188-d69d-4b80-ae16-8845f51e17b1')}
              size={8}>
              {t('beneficiaries.messages.acceptQuestion')}
            </Text>
            <Button
              label={t('beneficiaries.iAccept')}
              action={closeAndAccept}
              style={{marginTop: 20}}
            />
            <Button
              label={t('beneficiaries.iDecline')}
              action={closeAndDecline}
              style={{
                marginTop: 20,
                borderColor: AppStylesV2.secondary_yellow,
                borderWidth: 0.5,
              }}
              type={'transparent'}
              textColor={AppStylesV2.secondary_yellow}
            />
          </View>
        </View>
      </SliderModalV2>
    );
  });
