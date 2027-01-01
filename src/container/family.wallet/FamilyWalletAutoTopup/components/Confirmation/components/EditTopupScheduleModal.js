// @flow

import getTestId from 'urpay/utils/getTestId';
import {SliderModalV2} from '../../../../../../components/SliderModalV2/sliderModalV2';
import {StyleSheet, View} from 'react-native';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {PageSpace} from '../../../../../../components/PageSpace/pageSpace';
import Button from '../../../../../../components/ButtonV2';
import {SuccessNewContainer} from '../../../../../../components/SuccessNewContainer';
import {Util} from '../../../../../../util';
import Dimensions from 'react-native/Libraries/Utilities/Dimensions';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  action?: () => Promise<void> | void,
  onDeleteAutoTopup: () => Promise<void> | void,
  loading?: boolean,
};

type ModalProps = {
  open: () => void,
  close: () => void,
} | null;

export const EditTopupScheduleModal: React.AbstractComponent<Props, Object> =
  React.forwardRef((props, ref) => {
    const {AppStylesV2} = useTheme();
    const {t, i18n} = useTranslation();
    const dispatch = useDispatch();

    const modalRef = React.useRef<ModalProps>(null);

    const closeModal = () => modalRef.current?.close();
    const openModal = () => modalRef.current?.open();

    React.useImperativeHandle(ref, () => ({
      close: closeModal,
      open: openModal,
    }));

    return (
      <SliderModalV2
        {...getTestId('SliderModalV2.57c97c20-7af8-4ad1-865f-417cb72f3214')}
        ref={modalRef}
        onClose={() => (props?.action !== undefined ? props?.action() : {})}
        bgColor={AppStylesV2.background_default}
        maxHeight={Dimensions.get('window').height * 0.45}
        scrollEnabled={false}
        withPaddingBottom={false}>
        <View
          {...getTestId('View.23b7246a-64d4-4d34-b575-c83221bdb043')}
          style={styles.container}>
          <SuccessNewContainer
            {...getTestId(
              'SuccessNewContainer.95a50b2c-81a3-4591-9fee-e9b1e6a01c51'
            )}
            title={t('FamilyW.UpTopup.Title')}
            message={t('FamilyW.UpTopup.Des')}
            hideIcon
          />
          <PageSpace
            {...getTestId('PageSpace.c5889d91-7222-4487-a8b5-4e694be13f9d')}
            size={10}
          />
          <Button
            label={t('MaybeLater.Button')}
            type="secondary"
            action={closeModal}
            disabled={props.loading}
            loading={props.loading}
          />
          <PageSpace
            {...getTestId('PageSpace.2557e39e-56c3-44be-aec9-63e92b6a7801')}
            size={10}
          />
          <Button
            label={t('DeleteToUpdate.Button')}
            type="primary"
            action={props.onDeleteAutoTopup}
            disabled={props.loading}
            loading={props.loading}
          />
        </View>
      </SliderModalV2>
    );
  });

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 30,
    justifyContent: 'flex-start',
    height: Util.Functions.GetDeviceDimensions().height / 1.68,
    width: '100%',
  },
});
