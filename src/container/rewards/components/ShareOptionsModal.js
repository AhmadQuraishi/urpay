// @flow

import type {SliderRefProps} from '../../transactions.list/accountListDetails/index.type';
import type {Node} from 'react';

import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import Button from '../../../components/ButtonV2';
import {SliderModalV2} from '../../../components/SliderModalV2/sliderModalV2';
import {SuccessNewContainer} from '../../../components/SuccessNewContainer';
import {PageSpace} from 'urpay/components';
import {Util} from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  link?: string,
  onQrCodeShare?: () => void,
  referralCode: string | null,
};

export const ShareOptionsModal: React$AbstractComponent<Props, Object> =
  forwardRef(({link, onQrCodeShare, referralCode}: Props, ref): Node => {
    const {AppStylesV2} = useTheme();
    const {t, i18n} = useTranslation();

    const modalRef = useRef<SliderRefProps>(null);

    const openInviteFriendsOptionModal = useCallback(
      () => modalRef.current?.open(),
      []
    );
    const closeInviteFriendsOptionModal = useCallback(
      () => modalRef.current?.close(),
      []
    );

    useImperativeHandle(ref, () => ({
      close: closeInviteFriendsOptionModal,
      open: openInviteFriendsOptionModal,
    }));

    const shareApp = useCallback(() => {
      Util.Functions.Share(
        t('InviteFriend.shareMess', {link, code: referralCode})
      );
      closeInviteFriendsOptionModal();
    }, [link, closeInviteFriendsOptionModal, referralCode]);

    const handleQrCodeSharing = useCallback(() => {
      onQrCodeShare?.();
      closeInviteFriendsOptionModal();
    }, [closeInviteFriendsOptionModal, onQrCodeShare]);

    return (
      <SliderModalV2
        {...getTestId('SliderModalV2.4275ece1-026d-4a2b-9f88-5009a39bdb12')}
        ref={modalRef}
        bgColor={AppStylesV2.bg_color_1}
        maxHeight={i18n.language === 'ar' ? 400 : 370}
        scrollEnabled={false}
        withPaddingBottom={false}>
        <View
          {...getTestId('View.f5794521-aed5-4700-8fb3-83cfd049fe71')}
          style={styles.container}>
          <SuccessNewContainer
            {...getTestId(
              'SuccessNewContainer.d7da849b-d31d-4c55-87d1-2129f7f86350'
            )}
            title={t('Referral.Options.Title')}
            message={t('Referral.Options.Description')}
            hideIcon
          />
          <PageSpace
            {...getTestId('PageSpace.3d622a22-e43b-4940-97cc-bf27123eecad')}
            size={10}
          />
          <Button
            label={t('ShareInvitation.Button')}
            type="secondary"
            action={shareApp}
          />
          <PageSpace
            {...getTestId('PageSpace.35a9b6d9-524c-4bfb-8c03-7574e4db234b')}
            size={10}
          />
          <Button
            label={t('ShareQRCode.Button')}
            type="primary"
            action={handleQrCodeSharing}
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
