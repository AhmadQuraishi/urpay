import getTestId from 'src/util/getTestId';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import React, {useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {Image, View} from 'react-native';
import TextV2 from 'src/components/TextV2';
import Button from 'src/components/ButtonV2';
import {ModalRoutes, PrivateRoutes} from 'src/routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils';

export default React.forwardRef(function (props, ref) {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const nationalAddressAlertModalRef = useRef<any>();
  const navigation = useNavigation();

  React.useImperativeHandle(ref, () => ({
    open: () => nationalAddressAlertModalRef.current?.open(),
  }));

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.dbbfd5b0-b52b-4126-b61c-8bd981dbdf8a')}
      ref={nationalAddressAlertModalRef}>
      <View
        {...getTestId('View.9834a96b-015d-416f-ad4b-14f81db06a55')}
        style={{
          height: '100%',
          alignItems: 'center',
          marginTop: 30,
          marginHorizontal: 0,
        }}>
        <Image
          {...getTestId('Image.48dcee93-0eb8-40be-bd54-f4fcf4e54a52')}
          source={require('../../../../assets/img/national_address_logo.png')}
          style={{
            width: 135,
            height: 135,
          }}
          resizeMode="contain"
        />
        <View
          {...getTestId('View.613b9c7c-1214-4f2d-a4f0-559a5ca7f52c')}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 15,
          }}>
          <TextV2
            {...getTestId('TextV2.930d39f6-c46e-46d7-9a6a-6a939281f5e5')}
            size={24}
            weight={'bold'}
            color={AppStylesV2.content_heading}
            style={{marginVertical: 15, textAlign: 'center'}}>
            {t('IntTransfer.NAddress.Title')}
          </TextV2>
          <TextV2
            {...getTestId('TextV2.d8e3f2f7-c30d-4d11-a4fe-ee8f1924dbd2')}
            size={16}
            weight={'light'}
            color={AppStylesV2.content_paragraph}
            style={{textAlign: 'center', paddingHorizontal: 12}}>
            {t('IntTransfer.NAddress.Des')}
          </TextV2>
        </View>
        <View
          {...getTestId('View.d8e3f2f7-c30d-4d11-a4fe-ee8f1924dbd3')}
          style={{
            flex: 1,
            width: '100%',
            justifyContent: 'flex-end',
            paddingHorizontal: 16,
          }}>
          <Button
            {...getTestId('Button.d8e3f2f7-c30d-4d11-a4fe-ee8f1924dbd4')}
            label={t('Update2.Button')}
            action={() => {
              nationalAddressAlertModalRef.current.close();
              if (Util.Functions.isEligibleForSPL())
                navigation.navigate(PrivateRoutes.DASHBOARD.ADD_NEW_ADDRESS);
              else
                navigation.navigate(
                  ModalRoutes.REMITTANCE.NATIONAL_ADDRESS_UPDATE
                );
            }}
            style={{alignSelf: 'stretch'}}
            type={'primary'}
          />
        </View>
      </View>
      {/*<NationalAddressCompletionAlert
        {...getTestId(
          'NationalAddressCompletionAlert.31e4240e-10e9-47a8-8b7e-da41819f67a8',
        )}
        complete={() => setAddressMap(true)}
      />
      <Addresses_Create_Google
        {...getTestId(
          'Addresses_Create_Google.dc22c753-d955-4d9f-8a29-61e06778b8ac',
        )}
        close={() => {
          setAddressMap(false);
          onCloseDone();
        }}
        isOpen={addressMap}
        refresh={() =>
          Util.Functions.navigation.navigate(
            PrivateRoutes.DASHBOARD.SEND_MONEY_TO_INTERNATIONAL_BENEFICIARY,
          )
        }
        closeSuccess={closeSuccess}
      />*/}
    </SliderModalV2>
  );
});
