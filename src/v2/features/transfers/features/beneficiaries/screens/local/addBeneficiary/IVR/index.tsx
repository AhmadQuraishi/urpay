import React from 'react';
import ScreenWithIVR from 'src/v2/components/templates/screens/screenWithIvr';
import useController from './useController';

const AddBeneficiaryIVRScreen: React.FC = () => {
  const {
    popScreen,
    onSuccess,
    onFailed,
    onExpired,
    resendCodeProps,
    subTitle,
    bulkId,
    requestId,
  } = useController();

  return (
    <ScreenWithIVR
      key={requestId}
      popScreen={popScreen}
      onSuccess={onSuccess}
      onFailed={onFailed}
      onExpired={onExpired}
      subTitle={subTitle}
      bulkId={bulkId}
      requestId={requestId}
      resendCodeProps={resendCodeProps}
    />
  );
};

export default AddBeneficiaryIVRScreen;
