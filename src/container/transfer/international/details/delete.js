// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import API from '../../../../api';
import { SliderModalV2 } from '../../../../components/SliderModalV2/sliderModalV2';
import { Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Text from '../../../../components/TextV2';
import { PageSpace } from '../../../../components/PageSpace/pageSpace';
import Button from '../../../../components/ButtonV2';
import { Loader } from '../../../../components/Loader';
import { SetToast } from 'urpay/redux/redux.actions';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  beneficiaryId: string,
  onSuccess: () => {},
};

const InternationalBeneficiaryDelete = forwardRef((props: Props, ref): * => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const modalRef = useRef<any>();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const deleteBeneficiary = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Beneficiaries.deleteBeneficiary({
        id: props.beneficiaryId,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setLoading(false);
        return;
      }
      setLoading(false);
      close();
      props.onSuccess();
      dispatch(SetToast(`${t('beneficiaries.messages.29')}`, 'success'));
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  useImperativeHandle(ref, () => ({
    close: close,
    open: open,
  }));

  const open = () => {
    modalRef.current.open('top');
  };

  const close = () => {
    modalRef.current.close();
  };

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.cb76509e-54f8-42c2-941f-ebf4823b313a')}
    >
      <SliderModalV2
        {...getTestId('SliderModalV2.f9d452ff-61f8-45a8-9fa5-641c2136bb96')}
        ref={modalRef}
        withPaddingBottom={false}
        bgColor={AppStylesV2.background_light}
        autoCalculateHeight={true}
        maxHeight={375}
      >
        <View
          {...getTestId('View.4c5b905a-22fc-4f21-aff6-765628ed0cf3')}
          style={{
            flex: 1,
            paddingHorizontal: 16,
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View
            {...getTestId('View.bd53f748-d87e-4f48-9671-66d7560fc5c2')}
            style={{ flex: 1 }}
          >
            <Text
              {...getTestId('Text.30b1061f-c9e3-456f-afd3-5de7dc3c3361')}
              size={24}
              align={'center'}
              color={AppStylesV2.content_heading}
            >
              {t('IntTransfer.RejectMsg.Title')}
            </Text>
          </View>
          <View
            {...getTestId('View.530711f2-5a91-4815-96f9-5e4453e59943')}
            style={{ flex: 1 }}
          >
            <Text
              {...getTestId('Text.fd934e0c-af7f-483c-b9ff-2a3af12d52d9')}
              size={16}
              style={{ textAlign: 'center' }}
              weight={'light'}
              color={AppStylesV2.content_paragraph}
            >
              {t('IntTransfer.DeleteBenef.Description')}
            </Text>
          </View>
          <View
            {...getTestId('View.e9cc50c0-df0a-41fc-a220-2dd60a96d20c')}
            style={{
              width: '100%',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: Platform.select({
                ios: 48,
                android: 60,
              }),
            }}
          >
            <Button
              label={t('beneficiaries.noThanks')}
              action={close}
              disabled={false}
              containerStyle={{ width: '100%' }}
              type={'secondary'}
            />
            <PageSpace
              {...getTestId('PageSpace.03fbdd3b-5060-4e28-a6d3-44ece48b1f38')}
            />
            <Button
              label={t('DeleteBeneficiary.Button')}
              action={deleteBeneficiary}
              disabled={false}
              containerStyle={{ width: '100%' }}
            />
          </View>
        </View>
      </SliderModalV2>
      <Loader
        {...getTestId('Loader.631f1e88-1c40-4960-90e1-08d1ecfffcb5')}
        visible={loading}
      />
    </SafeAreaView>
  );
});

export default InternationalBeneficiaryDelete;
