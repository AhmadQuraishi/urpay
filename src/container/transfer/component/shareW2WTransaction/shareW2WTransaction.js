import React from 'react';
import {useTranslation} from 'react-i18next';
import getTestId from 'urpay/utils/getTestId';
import {AccountViewShot} from 'src/components/AccountViewShotV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {useTheme} from 'src/Theme/useTheme';
import {WALLET_SHARE_SNAP_POINT} from './constants';
import {ShareSheetContent} from './ShareSheetContent';
import {useShareW2WTransaction} from './useController';

export const ShareW2WTransaction = React.forwardRef((props, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const {shareData, onShareText} = props;

  const {
    modalRef,
    shareImageFlag,
    tierDetailsCode,
    shareText,
    shareImage,
    onCaptureImage,
    imageList,
    topSectionLabel,
    topSectionValue,
  } = useShareW2WTransaction(ref, shareData, onShareText);

  if (!shareData) {
    return null;
  }

  return (
    <>
      <AccountViewShot
        {...getTestId('AccountViewShot.w2w-share-history')}
        onCaptureImage={shareImageFlag ? onCaptureImage : undefined}
        list={imageList}
        title={t('W2W.SharePDF.Title')}
        isKid={tierDetailsCode === 'FAMILY'}
        withContactNumber={false}
        withSocials={false}
        topSectionSingleValue={true}
        topSectionLabel={topSectionLabel}
        topSectionValue={topSectionValue}
      />
      <SliderModalV2
        {...getTestId('SliderModalV2.w2w-share-history')}
        ref={modalRef}
        snapPoint={WALLET_SHARE_SNAP_POINT}
        maxHeight={WALLET_SHARE_SNAP_POINT}
        bgColor={AppStylesV2.background_default}>
        <ShareSheetContent onShareText={shareText} onShareImage={shareImage} />
      </SliderModalV2>
    </>
  );
});
