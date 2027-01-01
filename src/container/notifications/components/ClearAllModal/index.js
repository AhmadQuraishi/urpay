import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useRef} from 'react';
import {View, StyleSheet} from 'react-native';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {Util} from 'urpay/utils';
import Button from 'src/components/ButtonV2';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {SuccessNewContainer} from 'src/components/SuccessNewContainer';

const ClearAllModal = ({clearAll, isOpen, setIsClearModalOpen}) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const modalRef = useRef();

  const close = () => modalRef.current.close();
  const open = () => modalRef.current.open();

  useEffect(() => {
    if (isOpen) {
      open();
    }
  }, [isOpen]);

  const onClearAll = () => {
    clearAll();
    close();
  };

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.3678904f-3488-44ce-ab90-4968edd91495')}
      ref={modalRef}
      onClose={() => setIsClearModalOpen(false)}
      withPaddingBottom={true}
      snapPoint={Util.Functions.GetDeviceDimensions().height / 1.6}
      bgColor={AppStylesV2.background_default}>
      <View
        {...getTestId('View.07ea748c-4e95-442c-9798-dd7c8c66310c')}
        style={styles.container}>
        <SuccessNewContainer
          {...getTestId(
            'SuccessNewContainer.d3d49ad6-7114-4fdf-915e-ec8b9bdb6dd7'
          )}
          title={t('Notification.Clear.Title')}
          message={t('Notification.Clear.Description')}
          iconName={'InfoCircleRed'}
          iconFill="transparent"
        />
        <View
          {...getTestId('View.cbfed471-b023-4319-abac-646dd9ea0ee7')}
          style={styles.buttonContainer}>
          <Button
            label={t('NoThanks.Button')}
            style={styles.button}
            action={close}
            type="secondary"
          />
          <PageSpace
            {...getTestId('PageSpace.1d87f8d1-252e-45ee-b606-831e2b978b6d')}
          />
          <Button
            label={t('ClearAll.Button')}
            style={styles.button}
            action={onClearAll}
            type={'primary'}
          />
        </View>
      </View>
    </SliderModalV2>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 30,
    justifyContent: 'flex-start',
    height: Util.Functions.GetDeviceDimensions().height / 1.68,
  },
  buttonContainer: {
    marginTop: 10,
  },
  button: {
    marginTop: 10,
  },
});

export default ClearAllModal;
