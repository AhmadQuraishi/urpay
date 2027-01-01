import React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import { Util } from 'src/util';
import useActivateCardOTPController from './controller';

const CardsSettingsActivateCardOTP = () => {
    const { onSubmit, loading } = useActivateCardOTPController();

    const data = {
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.CARD_ACTIVATION,
        params: []
    };

    return (
        <ScreenWithOTP
            secureText={false}
            loading={loading}
            data={data}
            onCompleteOTP={onSubmit} />
    );
};

export default CardsSettingsActivateCardOTP;