// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { useCallback, useRef, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/core';
import { SliderModalV2 } from '../../../../components/SliderModalV2/sliderModalV2';
import Icon from '../../../../components/Icons';
import Button from '../../../../components/ButtonV2';
import { PrivateRoutes as PRV_Routes } from '../../../../routes/RoutesList';
import TextV2 from '../../../../components/TextV2';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  beneficiaryId: string,
  refreshBeneficiaries: () => {},
};

export const ActivateAlertModal: * = React.forwardRef(
  (props: Props, ref): * => {
    const { AppStylesV2 } = useTheme();
    const { t } = useTranslation();
    const [loading, setLoading] = React.useState(false);
    const navigation = useNavigation();
    const modalRef = useRef();
    const [contactItem, setContactItem] = useState();
    const open = (item) => {
      setContactItem(item);
      modalRef.current.open('top');
    };

    React.useImperativeHandle(ref, () => ({
      //close: close,
      open: open,
    }));

    const close = () => {
      modalRef.current.close();
    };

    const viewBeneficiaryDetails = useCallback(() => {
      close();
      navigation.navigate(
        PRV_Routes.REMITTANCE.EDIT_INTERNATIONAL_BENEFICIARY,
        {
          beneficiaryDetails: contactItem,
          isDisabled: true,
          refreshBeneficiaries: props.refreshBeneficiaries,
        }
      );
    }, [contactItem, navigation, props.refreshBeneficiaries]);
    const activateBeneficiary = useCallback(() => {
      close();
      navigation.navigate(PRV_Routes.REMITTANCE.ACTIVATE_BENEFICIARY, {
        beneficiaryId: contactItem.beneficiaryId,
        refreshBeneficiaries: props.refreshBeneficiaries,
      });
    }, [contactItem, navigation, props.refreshBeneficiaries]);

    return (
      <SafeAreaView
        {...getTestId('SafeAreaView.f6d47a95-8558-4152-842c-5f81ed27c448')}
      >
        <SliderModalV2
          {...getTestId('SliderModalV2.d859f196-4407-43b9-a754-54c3041bdc5e')}
          ref={modalRef}
          withPaddingBottom={true}
          bgColor={AppStylesV2.background_light}
          autoCalculateHeight={true}
          panGestureEnabled={false}
          maxHeight={500}
        >
          <View
            {...getTestId('View.a14caba4-2c2f-4341-8797-5dfdf7297002')}
            style={{
              justifyContent: 'space-between',
              alignItems: 'center',
              flex: 1,
              marginTop: 30,
              marginHorizontal: 0,
            }}
          >
            <Icon
              {...getTestId('Icon.1e7153ca-53a2-4445-b310-155f17cf8382')}
              name={'Info'}
              width={90}
              height={90}
              fill={AppStylesV2.primary}
            />
            <View
              {...getTestId('View.d385324f-7537-4f8e-9b22-91a0013edd6c')}
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 15,
              }}
            >
              <TextV2
                {...getTestId('TextV2.3657141a-8ccf-450e-a00c-f9bb3506cb11')}
                size={24}
                weight={'bold'}
                color={AppStylesV2.content_heading}
                style={{ marginBottom: 15, textAlign: 'center' }}
              >
                {t('IntTransfer.ListIVR.Title')}
              </TextV2>
              <TextV2
                {...getTestId('TextV2.9b026c0b-a946-4ddb-afe4-e8d4d4c56168')}
                size={16}
                weight={'light'}
                color={AppStylesV2.content_paragraph}
                style={{ textAlign: 'center', paddingHorizontal: 12 }}
              >
                {t('IntTransfer.ListIVR.Description')}
              </TextV2>
            </View>
            <View
              {...getTestId('View.cbfbc78c-07e0-40a9-86db-6f225c426ede')}
              style={{ width: '100%', paddingHorizontal: 16 }}
            >
              <Button
                label={t('ViewBeneficiaryDetails.Button')}
                action={viewBeneficiaryDetails}
                disabled={false}
                type={'secondary'}
                containerStyle={{ width: '100%' }}
              />
              <Button
                style={{ marginTop: 16 }}
                label={t('ActivateBeneficiary.Button')}
                action={activateBeneficiary}
                disabled={loading}
                loading={loading}
                containerStyle={{ width: '100%' }}
              />
            </View>
          </View>
        </SliderModalV2>
      </SafeAreaView>
    );
  }
);
