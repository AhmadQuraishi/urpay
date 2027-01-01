import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useTranslation} from 'react-i18next';
import IVRRemittance from 'src/components/IVRRemittance';
import {useController} from './useController';

const IVRActivationCall = () => {
  const {t} = useTranslation();

  const {
    confirmBeneficiary,
    ivrRequestId,
    ivrStatusCallbacks,
    close,
    countdownDurationMinutes,
  } = useController();

  return (
    <IVRRemittance
      {...getTestId('LocalTransferIVRActivation')}
      title={t('IVR.Transfer.Title')}
      subtitle={t('IVR.ConfirmBeneficiary.Dscription')}
      hint={t('IVR.Transfer.Hint')}
      onCancel={close}
      ivrStatusCallbacks={ivrStatusCallbacks}
      confirmBeneficiary={confirmBeneficiary}
      requestId={ivrRequestId}
      countdownDurationMinutes={countdownDurationMinutes}
    />
  );
};

export default IVRActivationCall;
