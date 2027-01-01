// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useRef} from 'react';
import {SliderModalV2} from '../../../../components/SliderModalV2/sliderModalV2';
import Icon from '../../../../components/Icons';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import {View} from 'react-native';
import Button from '../../../../components/ButtonV2';
import {useTranslation} from 'react-i18next';
import TextV2 from '../../../../components/TextV2';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  nextStep: () => {},
  disabled?: boolean,
};
export const CancelTransactionAlertModal: * = React.forwardRef(
  (props: Props, ref): * => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const modalRef = useRef();

    const open = () => {
      modalRef.current.open('top');
    };

    React.useImperativeHandle(ref, () => ({
      close: close,
      open: open,
    }));

    const close = React.useCallback(() => {
      modalRef.current.close();
    }, []);

    return (
      <SliderModalV2
        {...getTestId('SliderModalV2.ada18605-24bf-4865-ba24-bd39e56592e1')}
        ref={modalRef}
        snapPoint={600}
        maxHeight={470}
        avoidKeyboard={true}
        autoCalculateHeight={true}
        style={{
          backgroundColor: AppStylesV2.background_default,
        }}>
        <View
          {...getTestId('View.5e08abd4-f636-4ac1-b2b7-2eab223a3209')}
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            flex: 1,
            marginTop: 30,
            marginHorizontal: 0,
          }}>
          <Icon
            {...getTestId('Icon.84bb47c5-85bb-4cb8-a259-ed899cb41452')}
            name={'Info'}
            width={90}
            height={90}
            fill={AppStylesV2.content_negative}
          />
          <View
            {...getTestId('View.8939f714-0e6c-4ad7-923f-8f1b726d199e')}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              paddingVertical: 15,
            }}>
            <TextV2
              {...getTestId('TextV2.5fed6c65-1adf-48f3-beca-3be9eb366dd3')}
              size={24}
              weight={'bold'}
              color={AppStylesV2.content_heading}
              style={{marginBottom: 15, textAlign: 'center'}}>
              {t('InTransfer.CancelTra1.Title')}
            </TextV2>
            <TextV2
              {...getTestId('TextV2.2b76dcf5-78e3-4a92-a644-5a4dbfb2ddce')}
              size={16}
              weight={'light'}
              color={AppStylesV2.content_paragraph}
              style={{textAlign: 'center', paddingHorizontal: 12}}>
              {t('InTransfer.CancelTra1.Des')}
            </TextV2>
          </View>
          <View
            {...getTestId('View.191cda33-b9eb-4f61-b81d-a64a93a1a638')}
            style={{width: '100%', paddingHorizontal: 16}}>
            <Button
              label={t('NoThanks.Button')}
              action={close}
              type={'secondary'}
            />
            <PageSpace
              {...getTestId('PageSpace.f2ebf653-a31e-450e-b6b9-31598271c8ab')}
              size={8}
            />
            <Button
              label={t('CancelTransfer.Button')}
              disabled={props.disabled}
              action={() => {
                close();
                props.nextStep();
              }}
              type={'primary'}
            />
          </View>
        </View>
      </SliderModalV2>
    );
  }
);
