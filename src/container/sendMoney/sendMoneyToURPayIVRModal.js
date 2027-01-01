// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {DeviceEventEmitter, View, Image, TouchableOpacity} from 'react-native';
import {useTranslation} from 'react-i18next';
import CardsTitle from '../../components/CardsTitle/CardsTitle';
import {SendMoneyToURPayIVR} from './sendMoneyToURPayIVR';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  ref: string,
  data: {
    image: string, //receiver image
    name: string, //receiver name
    amount: string, //amount sent
  },
  close: () => {},
};

export const SendMoneyToURPayIVRModal: * = React.forwardRef(
  (props: Props, ref): * => {
    const {AppStylesV2} = useTheme();
    const modalRef = React.useRef();
    const {t} = useTranslation();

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
      <SliderModalV2
        {...getTestId('SliderModalV2.e188c850-a35a-4f26-ab84-120713284f56')}
        ref={modalRef}
        onClose={props.close}
        avoidKeyboard={true}
        style={{
          backgroundColor: AppStylesV2.background_light,
        }}>
        <View
          {...getTestId('View.9a35ff0e-6386-4f72-99a1-f4782235180a')}
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '100%',
          }}>
          <CardsTitle
            {...getTestId('CardsTitle.48e2ab62-444c-4128-b63d-752e26794572')}
            title={t('IVR.confirmTitle')}
            message={t('IVR.confirmMsg')}
            style={{marginHorizontal: 35}}
          />
          <SendMoneyToURPayIVR
            {...getTestId(
              'SendMoneyToURPayIVR.99f47ce3-9765-45ef-ac27-5468be98a8ed'
            )}
            close={close}
          />
        </View>
      </SliderModalV2>
    );
  }
);
