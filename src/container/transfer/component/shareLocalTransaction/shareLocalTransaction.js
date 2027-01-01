import React from 'react';
import {useTranslation} from 'react-i18next';
import getTestId from 'urpay/utils/getTestId';
import {AccountViewShot} from 'src/components/AccountViewShotV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {useTheme} from 'src/Theme/useTheme';
import {ShareSheetContent} from './ShareSheetContent';
import {useShareLocalTransaction} from './useController';

export const ShareLocalTransaction = React.forwardRef((props, ref) => {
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
  } = useShareLocalTransaction(ref, shareData, onShareText);

  if (!shareData) {
    return null;
  }

  return (
    <>
      <AccountViewShot
        {...getTestId('AccountViewShot.local-share-history')}
        onCaptureImage={shareImageFlag ? onCaptureImage : undefined}
        list={imageList}
        title={t('general.transactionRequestType.COUT_SARIE')}
        isKid={tierDetailsCode === 'FAMILY'}
        withContactNumber={false}
        withSocials={false}
        topSectionSingleValue={true}
        topSectionLabel={topSectionLabel}
        topSectionValue={topSectionValue}
      />
      <SliderModalV2
        {...getTestId('SliderModalV2.local-share-history')}
        ref={modalRef}
        snapPoint={385}
        maxHeight={385}
        bgColor={AppStylesV2.background_default}>
        <ShareSheetContent onShareText={shareText} onShareImage={shareImage} />
      </SliderModalV2>
    </>
  );
});
