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
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  action?: () => Promise<void> | void,
  onPrimaryButtonPress?: () => Promise<void> | void,
  onSecondaryButtonPress?: () => Promise<void> | void,
  title?: string,
  subTitle?: string,
  primaryButtonLabel?: string,
  secondaryButtonLabel?: string,
  disablePrimaryButton?: boolean,
  disableSecondaryButton?: boolean,
};

type ModalProps = {
  open: () => void,
  close: () => void,
} | null;

export const AutoTopupActionModal: React.AbstractComponent<Props, Object> =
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
        {...getTestId('SliderModalV2.4275ece1-026d-4a2b-9f88-5009a39bdb12')}
        ref={modalRef}
        onClose={() => (props?.action !== undefined ? props?.action() : {})}
        bgColor={AppStylesV2.background_default}
        maxHeight={i18n.language === 'ar' ? 400 : 350}
        scrollEnabled={false}
        withPaddingBottom={false}>
        <View
          {...getTestId('View.f5794521-aed5-4700-8fb3-83cfd049fe71')}
          style={styles.container}>
          <SuccessNewContainer
            {...getTestId(
              'SuccessNewContainer.d7da849b-d31d-4c55-87d1-2129f7f86350'
            )}
            title={props.title || ''}
            message={props.subTitle || ''}
            hideIcon
          />
          <PageSpace
            {...getTestId('PageSpace.3d622a22-e43b-4940-97cc-bf27123eecad')}
            size={10}
          />
          <Button
            label={props.primaryButtonLabel || t('MaybeLater.Button')}
            type="secondary"
            action={props.onPrimaryButtonPress || closeModal}
            disabled={props.disablePrimaryButton}
          />
          <PageSpace
            {...getTestId('PageSpace.35a9b6d9-524c-4bfb-8c03-7574e4db234b')}
            size={10}
          />
          <Button
            label={props.secondaryButtonLabel || t('Delete.Button')}
            type="primary"
            action={props.onSecondaryButtonPress}
            disabled={props.disableSecondaryButton}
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
