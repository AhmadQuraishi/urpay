// @flow

import getTestId from 'urpay/utils/getTestId';
import Interstitial from 'src/v2/features/advertisements/components/Interstitial';
import useController from './controller';
import {forwardRef, useImperativeHandle} from 'react';

const InterstitialModal = forwardRef((props: {onDismiss: () => {}}, ref) => {
  const adId = 'FIRST_TIME_LOGIN';
  const {loadData, canShow, show, displayInterstitial} = useController(adId);

  useImperativeHandle(ref, () => ({
    loadData: loadData,
    canShow: canShow,
    show: show,
  }));

  if (!displayInterstitial) {
    return <></>;
  }

  return (
    <Interstitial
      {...getTestId('Interstitial.b976badc-a39d-4a4d-a6e5-ae9b93956409')}
      screenName={adId}
      onDismiss={props.onDismiss}
    />
  );
});

export default InterstitialModal;
