import * as React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import useController from './useController';

const LocalTransferOTPScreen = () => {
  const {onCompleteOTP, purpose, params, formattedAmount} = useController();

  return (
    <ScreenWithOTP
      secureText={true}
      sms={true}
      data={{
        purpose,
        currency: 'SAR',
        AMOUNT: formattedAmount,
        params: params as any,
      }}
      onCompleteOTP={onCompleteOTP}
    />
  );
};

export default React.memo(LocalTransferOTPScreen);

