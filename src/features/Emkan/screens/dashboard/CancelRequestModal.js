//@flow
import type {Node} from 'react';

import React, {forwardRef, useCallback, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import Button from '../../../../components/ButtonV2';
import {PageSpace} from '../../../../components';
import {SliderModalV2} from '../../../../components/SliderModalV2/sliderModalV2';
import {SuccessNewContainer} from '../../../../components/SuccessNewContainer';
import {Util} from '../../../../util';
import type {SliderRefProps} from '../../../../container/transactions.list/accountListDetails/index.type';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  selectedItem: null | Record<string, string>,
  onCancelApplication?: (item: null | Record<string, string>) => Promise<void>,
};

export const CancelRequestModal: React$AbstractComponent<Props, Object> =
  forwardRef((props, ref): Node => {
    const {t} = useTranslation();
    const {AppStylesV2} = useTheme();
    const styles = useStyle(style);

    const {selectedItem, onCancelApplication} = props;

    const modalRef = React.useRef<SliderRefProps>(null);

    const open = () => modalRef.current?.open();
    const close = () => modalRef.current?.close();

    React.useImperativeHandle(ref, () => ({
      open,
      close,
    }));

    return (
      <SliderModalV2
        ref={modalRef}
        scrollEnabled={false}
        withPaddingBottom={false}
        maxHeight={400}
        bgColor={AppStylesV2.background_default}>
        <View style={styles.container}>
          <SuccessNewContainer
            title={t('Emkan.CancelRequest.Title')}
            message={t('Emkan.CancelRequest.Description', {
              number: selectedItem?.applicationId,
            })}
            hideIcon
          />
          <PageSpace />
          <Button
            label={t('NoThanks.Button')}
            type="secondary"
            action={close}
          />
          <PageSpace />
          <Button
            label={t('Emkan.CancelRequest.PrimaryButton')}
            type="primary"
            action={() => onCancelApplication?.(selectedItem)}
          />
        </View>
      </SliderModalV2>
    );
  });

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: 30,
      justifyContent: 'flex-start',
      height: Util.Functions.GetDeviceDimensions().height / 1.68,
      width: '100%',
    },
    listStyle: {backgroundColor: 'transparent'},
  });
