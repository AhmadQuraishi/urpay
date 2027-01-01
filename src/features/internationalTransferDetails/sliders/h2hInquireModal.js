// @flow

import getTestId from 'src/util/getTestId';
import * as React from 'react';
import {useCallback, useImperativeHandle, useRef} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {TextV2} from 'src/components';
import Button from 'src/components/ButtonV2';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';

export const H2HInquireAlertModal = React.forwardRef((props, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const modalRef = useRef();
  const [isAmendment, setIsAmendment] = React.useState(false);

  const close = React.useCallback(() => {
    modalRef.current.close();
  }, []);

  const buttonPrimary = useCallback(() => {
    modalRef.current.close();
  }, []);

  const open = useCallback((status) => {
    setIsAmendment(status === Util.Constants.INTERNATIONAL_TRANSACTION_STATUS.AMENDMENT_IN_PROGRESS);
    modalRef.current.open('top');
  }, []);

  useImperativeHandle(ref, () => ({
    close: close,
    open: open,
  }));

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.ada18605-24bf-4865-ba24-bd39e56592e1')}
      ref={modalRef}
      snapPoint={450}
      maxHeight={370}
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
          marginHorizontal: 0,
        }}>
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
            {isAmendment ? t('IntTransfer.EditTagain.Title') : t('InTransfer.CancAgain.Title')}
          </TextV2>
          <TextV2
            {...getTestId('TextV2.2b76dcf5-78e3-4a92-a644-5a4dbfb2ddce')}
            size={16}
            weight={'light'}
            color={AppStylesV2.content_paragraph}
            style={{textAlign: 'center', paddingHorizontal: 12}}>
            {isAmendment ? t('IntTransfer.EditTagain.Des') : t('InTransfer.CancAgain.Des')}
          </TextV2>
        </View>
        <View
          {...getTestId('View.191cda33-b9eb-4f61-b81d-a64a93a1a638')}
          style={{width: '100%', paddingHorizontal: 16}}>
          <Button
            label={t('Gotit.Button')}
            action={buttonPrimary}
            type={'primary'}
          />
        </View>
      </View>
    </SliderModalV2>
  );
});
