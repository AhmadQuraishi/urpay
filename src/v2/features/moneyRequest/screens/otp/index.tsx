import React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import useController from './useController';

const OTPScreen: React.FC = () => {
  const {
    onCompleteOTP,
    purpose,
    params,
    formattedAmount,
    ivrModalRef,
    handleIVRDone,
  } = useController();

  return (
    <>
      <ScreenWithOTP
        secureText={false}
        sms={true}
        data={{
          purpose: purpose,
          currency: 'SAR',
          AMOUNT: formattedAmount,
          params: params as any,
        }}
        onCompleteOTP={onCompleteOTP}
      />

      {/* IVR fallback confirmation (matching old code's E430191 handling) */}
      <InfoModal
        ref={ivrModalRef}
        sheetSize="S"
        isOpen={false}
        modalType="default"
        titleLabel={{key: 'IVR.confirmTitle'}}
        messageLabel={{key: 'IVR.confirmMsg'}}
        icon={{
          name: 'IVR',
        }}
        primaryButton={{
          label: {key: 'general.done'},
          action: handleIVRDone,
          type: 'primary_default',
        }}
      />
    </>
  );
};

export default React.memo(OTPScreen);
