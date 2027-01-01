// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { useRef, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/core';
import { SliderModalV2 } from '../../../components/SliderModalV2/sliderModalV2';
import Icon from '../../../components/IconsV2';
import Button from '../../../components/ButtonV2';
import { PrivateRoutes as PRV_Routes } from '../../../routes/RoutesList';
import TextV2 from '../../../components/TextV2';
import { PageSpace } from '../../../components/PageSpace/pageSpace';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  beneficiaryId: string,
  refreshBeneficiaries: () => {},
};

export const AmlockAlertModal: * = React.forwardRef((props: Props, ref): * => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();
  const modalRef = useRef();
  const [beneficiaryId, setBeneficiaryId] = useState();
  const open = (id) => {
    setBeneficiaryId(id);
    modalRef.current.open('top');
  };

  React.useImperativeHandle(ref, () => ({
    close: close,
    open: open,
  }));

  const close = () => {
    modalRef.current.close();
  };

  const navigateToForm = () => {
    navigation.navigate(PRV_Routes.REMITTANCE.AMLOCK_FROM, {
      beneficiaryId: beneficiaryId,
      refreshBeneficiaries: props.refreshBeneficiaries,
    });
    close();
  };

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.23a0d8a3-f653-4807-8534-7e9b9181310f')}
    >
      <SliderModalV2
        {...getTestId('SliderModalV2.269d200e-ccfd-4ec5-ad7a-99192116cac1')}
        ref={modalRef}
        snapPoint={600}
        maxHeight={500}
        autoCalculateHeight={true}
        style={{
          backgroundColor: AppStylesV2.background_default,
        }}
      >
        <View
          {...getTestId('View.b49c74ae-007d-46e6-9414-e58884cb5aec')}
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            flex: 1,
            marginTop: 30,
            marginHorizontal: 0,
          }}
        >
          <Icon
            {...getTestId('Icon.3ae391a4-7596-401e-913a-d7a9dbc43d60')}
            name={'Info'}
            width={90}
            height={90}
            fill={AppStylesV2.primary}
          />
          <View
            {...getTestId('View.5b72a820-0809-4ee0-bf0f-fa68c096d9d8')}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              paddingVertical: 15,
            }}
          >
            <TextV2
              {...getTestId('TextV2.d68bf86f-2af4-4b61-86b7-1d7eb3047ead')}
              size={24}
              weight={'bold'}
              color={AppStylesV2.content_heading}
              style={{ marginBottom: 15, textAlign: 'center' }}
            >
              {t('IntTransfer.DetailsNeed.Title')}
            </TextV2>
            <TextV2
              {...getTestId('TextV2.e336af49-bb77-41dd-bd41-c76e003f622c')}
              size={16}
              weight={'light'}
              color={AppStylesV2.content_paragraph}
              style={{ textAlign: 'center', paddingHorizontal: 12 }}
            >
              {t('IntTransfer.DetailsNeed.Description')}
            </TextV2>
          </View>
          <View
            {...getTestId('View.15e71a78-ca06-47ce-8444-25bd376b16f0')}
            style={{ width: '100%', paddingHorizontal: 16 }}
          >
            <Button
              label={t('Later.Button')}
              action={close}
              type={'secondary'}
            />
            <PageSpace
              {...getTestId('PageSpace.89e047ac-362a-40ab-a34e-d12b58bd9984')}
              size={8}
            />
            <Button
              label={t('CompleteDetails.Button')}
              action={navigateToForm}
              type={'primary'}
            />
          </View>
        </View>
      </SliderModalV2>
    </SafeAreaView>
  );
});
