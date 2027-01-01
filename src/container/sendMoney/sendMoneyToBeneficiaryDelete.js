// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';

import Text from '../../components/Text';
import Button from '../../components/ButtonV2';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {Loader} from '../../components/Loader';
import Icon from '../../components/Icons';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  beneficiaryId: string,
  onSuccess: () => {},
};

export const SendMoneyToBeneficiaryDelete: * = React.forwardRef(
  (props: Props, ref): * => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const modalRef = React.useRef<any>();
    const [loading, setLoading] = React.useState(false);
    const dispatch = useDispatch();
    const navigation = useNavigation();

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

    React.useImperativeHandle(ref, () => ({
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
      <>
        <SliderModalV2
          {...getTestId('SliderModalV2.09838818-9b91-4cb4-8a33-3ca6f30edaed')}
          ref={modalRef}
          withPaddingBottom={false}
          bgColor={AppStylesV2.background_light}
          autoCalculateHeight={true}
          maxHeight={550}>
          <View
            {...getTestId('View.3c42c27c-6b16-4205-a76f-d490d025de33')}
            style={{
              marginHorizontal: 30,
              alignItems: 'center',
              justifyContent: 'space-between',
              height: 0.55 * Util.Functions.GetDeviceDimensions().height,
            }}>
            <View
              {...getTestId('View.783c4716-ed80-45f9-a7fd-a8181a53246f')}
              style={{
                paddingTop: 30,
              }}>
              <Icon
                {...getTestId('Icon.99ee371a-a3ce-43d2-bf04-df2ee7e9deb8')}
                name={'DeleteCircle'}
                width={100}
                height={100}
              />
            </View>
            <View {...getTestId('View.f6343ba9-53e7-4d2c-bda8-a76decd77962')}>
              <Text
                {...getTestId('Text.57a71d14-aa2c-4edd-8b5b-ee49b21d489a')}
                size={18}
                align={'center'}
                weight={'bold'}
                color={AppStylesV2.content_heading}>
                {t('beneficiaries.deleteBeneficiary')}
              </Text>
              <PageSpace
                {...getTestId('PageSpace.60428407-11dd-4da5-8097-069ee1d5f10c')}
              />
              <Text
                {...getTestId('Text.4c92d293-4eed-4551-905a-69ef53575da2')}
                size={8}
                style={{textAlign: 'center'}}
                weight={'bold'}
                color={AppStylesV2.content_paragraph}>
                {t('beneficiaries.messages.28')}
              </Text>
            </View>
            <View
              {...getTestId('View.077b4f09-e531-4b8a-abc8-dc75b1c163a4')}
              style={{
                width: '100%',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Button
                label={t('beneficiaries.deleteBeneficiary')}
                action={deleteBeneficiary}
                disabled={false}
                type={'cancel'}
              />
              <PageSpace
                {...getTestId('PageSpace.8793e44c-62d9-4db3-bcc1-efdad8ec43a4')}
              />

              <Button
                label={t('beneficiaries.noThanks')}
                action={close}
                disabled={false}
                type={'danger'}
              />
            </View>
          </View>
        </SliderModalV2>
        <Loader
          {...getTestId('Loader.2b5ea21d-b201-487c-a77c-5b34f0d2084d')}
          visible={loading}
        />
      </>
    );
  }
);
