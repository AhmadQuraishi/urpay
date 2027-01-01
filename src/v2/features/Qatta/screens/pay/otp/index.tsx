import React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import { useController } from './controller';

const PayQattaOTPScreen: React.FC = () => {
    const { onCompleteOTP, purpose, formattedAmount } = useController();

    return (
        <ScreenWithOTP
            secureText={false}
            sms={true}
            data={{
                purpose: purpose,
                currency: 'SAR',
                AMOUNT: formattedAmount,
                params: { currency: 'SAR', AMOUNT: formattedAmount },
            }}
            onCompleteOTP={onCompleteOTP}
        />
    );
};

export default React.memo(PayQattaOTPScreen);
