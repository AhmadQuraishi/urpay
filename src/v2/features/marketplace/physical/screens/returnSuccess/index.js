// @flow

import React from 'react';
import {SuccessScreenV2} from 'src/components/SuccessScreen';
import style from './styles';
import useController from './useController';
import {useStyle} from 'src/Theme/useStyle';

const PhysicalReturnSuccess = () => {
  const styles = useStyle(style);
  const {t, goBackToOrderDetailsScreen, onShare} = useController();
  return (
    <SuccessScreenV2
      title={t('SuccessMsg.Title', 'Thank You!')}
      titleStyles={styles.titleStyles}
      btn={{label: t('General.Done'), action: goBackToOrderDetailsScreen}}
      description={t(
        'UrpayStore.Done.Description',
        'Your request to return items has been received. You’ll receive a notification form the provider for more info.'
      )}
      descriptionStyles={styles.descriptionStyles}
      // screenName='MP_RECHARGE_INTERNATIONALLY' // TODO: need to share these names with firbase team
      // screenName='MP_TRANSFER_LOCALLY'
      // withBanner={true}
    />
  );
};
export default PhysicalReturnSuccess;
