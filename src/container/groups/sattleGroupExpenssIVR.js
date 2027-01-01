// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { SliderModalV2 } from '../../components/SliderModalV2/sliderModalV2';
import { View } from 'react-native';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import { useTranslation } from 'react-i18next';
import { Loader } from '../../components/Loader';
import CardsTitle from '../../components/CardsTitle/CardsTitle';
import Button from '../../components/ButtonV2';
import { Util } from 'urpay/utils';
import { CircleIconView } from '../../components/CircleIconView';
import { useTheme } from 'src/Theme/useTheme';

type Props = {
  ref: string,
  data: {
    image: string, //receiver image
    name: string, //receiver name
    amount: string, //amount sent
  },
};

export const SattleGroupExpenssIVR: * = React.forwardRef(
  (props: Props, ref): * => {
    const { AppStylesV2 } = useTheme();
    const modalRef = React.useRef();
    const { t } = useTranslation();

    React.useImperativeHandle(ref, () => ({
      close: close,
      open: open,
    }));
    const open = () => {
      modalRef.current.open('top');
    };
    const close = () => {
      if (props.onClose) {
        props?.onClose?.();
      }
      modalRef.current.close();
    };

    return (
      <>
        <SliderModalV2
          {...getTestId('SliderModalV2.afa39f3e-f98d-442d-9bac-6cd0a0ff7f74')}
          ref={modalRef}
          onClose={props.onClose}
          avoidKeyboard={true}
          style={{
            backgroundColor: AppStylesV2.background_light,
          }}
        >
          <View
            {...getTestId('View.a171ff45-8891-42fc-b53e-2dc7fae60b8a')}
            style={{
              justifyContent: 'space-between',
              alignItems: 'center',
              height: AppStylesV2.modalHeight * 0.95,
            }}
          >
            <CardsTitle
              {...getTestId('CardsTitle.3f8a1649-cacb-4b4e-ac12-cb854d900833')}
              title={t('IVR.confirmTitle')}
              message={t('IVR.confirmMsg')}
              style={{ marginHorizontal: 35 }}
            />
            <View
              {...getTestId('View.ef5ae5bb-dcc0-4bfc-a1da-a74a21e5fc8a')}
              style={{
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: 20,
              }}
            >
              <CircleIconView
                {...getTestId(
                  'CircleIconView.90bc2096-d7cd-461b-ab43-ddc52ba67fc6'
                )}
                type={props.data.image ? 'img' : 'text'}
                icon={
                  props.data.image
                    ? { name: props.data.image }
                    : { color: AppStylesV2.content_inverted }
                }
                size={60}
                bg={Util.Functions.GetNameBgColor(props.data.name)}
                label={props.data.name}
              />
              <Text
                {...getTestId('Text.7513cc8e-915a-41d3-9a59-f64af029e61b')}
                style={{ padding: 20 }}
                size={8}
                align={'center'}
              >
                {props.data.name}
              </Text>
            </View>
            <View
              {...getTestId('View.1b8f5edb-0e59-4a5e-a9c9-0e0bab74554f')}
              style={{
                margin: 20,
                width: '90%',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <View
                {...getTestId('View.ef93b0d3-9f61-4ae2-81b8-20d64e377230')}
                style={{
                  flexDirection: 'row',
                  width: '100%',
                  padding: 15,
                  justifyContent: 'space-evenly',
                  alignItems: 'center',
                  borderWidth: 0.5,
                  borderColor: AppStylesV2.content_paragraph,
                  borderRadius: 10,
                  marginBottom: 30,
                }}
              >
                <Icon
                  {...getTestId('Icon.9bb825c4-39ee-47bd-879c-99dfd3334392')}
                  name={'AlertMessage'}
                  width={20}
                  height={20}
                  style={{ padding: 5 }}
                />
                <Text
                  {...getTestId('Text.583b57d2-0b6c-4e10-9fd8-6e3a3e6b53ee')}
                  size={5}
                  color={AppStylesV2.content_paragraph}
                >
                  {t('IVR.alert')}
                </Text>
              </View>
              <Button
                label={t('general.done')}
                action={close}
                shape={'round'}
                type={'primary'}
                style={{ alignSelf: 'center' }}
                disabled={false}
              />
            </View>
          </View>
        </SliderModalV2>
        <Loader
          {...getTestId('Loader.9771e478-679b-4d53-94da-a0349ed70f2f')}
          visible={false}
        />
      </>
    );
  }
);
