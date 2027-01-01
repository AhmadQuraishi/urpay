// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { useState } from 'react';
import { Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import API from '../../../api';
import { SetToast } from '../../../redux/redux.actions/setToast';
import { SliderModalV2 } from '../../../components/SliderModalV2/sliderModalV2';
import Text from '../../../components/TextV2';
import { PageSpace } from '../../../components/PageSpace/pageSpace';
import Button from '../../../components/ButtonV2';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  onSuccess: () => {},
};

const DeleteBeneficiary: * = React.forwardRef((props: Props, ref): * => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const modalRef = React.useRef<any>();
  const [loading, setLoading] = React.useState(false);
  const dispatch = useDispatch();
  const [beneficiaryId, setBeneficiaryId] = useState();

  const { bottom } = useSafeAreaInsets();
  const deleteBeneficiary = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Beneficiaries.deleteBeneficiary({
        id: beneficiaryId,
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

  React.useImperativeHandle(ref, () => ({
    close: close,
    open: open,
  }));

  const open = (id) => {
    setBeneficiaryId(id);
    modalRef.current.open('top');
  };

  const close = () => {
    modalRef.current.close();
  };

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.4242e76c-f963-4a68-86f1-c151415d92ff')}
    >
      <SliderModalV2
        {...getTestId('SliderModalV2.17eb544b-86a3-484e-9182-55acd45d5ce5')}
        ref={modalRef}
        withPaddingBottom={false}
        bgColor={AppStylesV2.background_light}
        autoCalculateHeight={true}
        panGestureEnabled={false}
        maxHeight={400 + bottom}
      >
        <View
          {...getTestId('View.eb50f3c3-a98f-46ec-ba34-9399a13ec1af')}
          style={{
            width: '100%',
            paddingHorizontal: 16,
            paddingTop: 30,
            alignItems: 'center',
            justifyContent: 'space-between',
            flex: 1,
          }}
        >
          <View {...getTestId('View.3b2be523-fe29-4ef9-bf5a-4821d5ebdd1b')}>
            <Text
              {...getTestId('Text.df426a4c-1b0d-4656-813d-36d0684b5204')}
              size={24}
              align={'center'}
              color={AppStylesV2.content_heading}
            >
              {t('IntTransfer.RejectMsg.Title')}
            </Text>
            <PageSpace
              {...getTestId('PageSpace.8a80768f-eade-4577-b418-f6cd02993332')}
            />
            <Text
              {...getTestId('Text.9da3489a-9af4-4a1e-a6a3-0f42efdcfad1')}
              size={16}
              style={{ textAlign: 'center' }}
              weight="light"
              color={AppStylesV2.content_paragraph}
            >
              {t('IntTransfer.DeleteBenef.Description')}
            </Text>
          </View>
        </View>
        <View
          {...getTestId('View.57fad627-9f5f-4276-852e-5b2568251b98')}
          style={{
            width: '100%',
            alignItems: 'center',
            position: 'absolute',
            bottom: Platform.select({
              ios: 32 + bottom,
              android: 70 + bottom,
            }),
            paddingHorizontal: AppStylesV2.page_padding,
            gap: AppStylesV2.page_padding,
          }}
        >
          <Button
            label={t('NoThanks.Button')}
            action={close}
            disabled={false}
            type={'secondary'}
            containerStyle={{ width: '100%' }}
          />
          <Button
            label={t('DeleteBeneficiary.Button')}
            action={deleteBeneficiary}
            disabled={loading}
            loading={loading}
            containerStyle={{ width: '100%' }}
          />
        </View>
      </SliderModalV2>
    </SafeAreaView>
  );
});

export default DeleteBeneficiary;
