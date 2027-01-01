import React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import { Util } from 'urpay/utils/index';
import useController from './useController';

const VerificationCode = () => {
    const { onVerificationCodeSuccess } = useController();
    return (
        <ScreenWithOTP
            data={{
                purpose: Util.Constants.OTP_GENERATION_PURPOSE.MUSAND_PAY_SALARY,
                params: undefined
            }}
            onCompleteOTP={onVerificationCodeSuccess}
        />
    );
};

export default VerificationCode;