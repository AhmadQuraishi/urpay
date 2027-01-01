import useController from './controller';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import Title from 'src/v2/components/atoms/title';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import { use } from 'i18next';
import { useEffect, useRef } from 'react';

const FamilyReqAlert = () => {
  const {
    isFamilyRequestAlertVisible,
    handleCloseAlert,
    pendingLinkToFamilyRequestsCount,
    primaryButtonAction,
  } = useController();

  const ref = useRef<any>(null);
  useEffect(() => {
    if (isFamilyRequestAlertVisible) {
      setTimeout(() => {
        ref.current?.open();
      }, 100);
    }
  }, [isFamilyRequestAlertVisible]);
  
  return (
    <InfoModal
    ref={ref}
      isOpen={isFamilyRequestAlertVisible}
      onClose={handleCloseAlert}
      titleLabel={{key: 'WalletLinking.alert.title'}}
      messageLabel={{
        key: 'WalletLinking.alert.subTitle',
        interpolationMap: {num: pendingLinkToFamilyRequestsCount.count},
      }}
      icon={{
        name: 'OutlinedWarningTriangle',
      }}
      primaryButton={{
        label: {key: 'WalletLinking.alert.primaryButton'},
        action: primaryButtonAction,
        type: BUTTON_TYPES.PRIMARY_DEFAULT,
      }}
      secondaryButton={{
        label: {key: 'WalletLinking.alert.secondaryButton'},
        action: handleCloseAlert,
        type: BUTTON_TYPES.SECONDARY_DEFAULT,
      }}/>
  );
};

export default FamilyReqAlert;
