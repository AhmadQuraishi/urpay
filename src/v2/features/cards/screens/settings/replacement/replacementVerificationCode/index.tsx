import React from 'react';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import { ReplacementVerificationCodeController } from './controller';

const CardsSettingsReplacementVerficationCode = () => {
    const {
        submitting,
        onSubmit,
    } = ReplacementVerificationCodeController();

    return (
        <ScreenWithVerificationCode
            headerProps={{
                headerLabel: {key: 'LoginReg.LoginPasscode.Title'},
                subTitleLabel: {key: 'LoginReg.LoginPasscode.Description'},
                closeIndicator: 'POP',
            }}
            secureText={true}
            loading={submitting}
            onSubmit={onSubmit}
        />
    );
};

export default CardsSettingsReplacementVerficationCode;