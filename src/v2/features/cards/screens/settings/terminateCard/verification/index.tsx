import React from 'react';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import { TerminateCardVerificationController } from './controller';

const CardsSettingsTerminateVerficationCode = () => {
    const {
        submitting,
        onSubmit,
    } = TerminateCardVerificationController();

    return (
        <ScreenWithVerificationCode
            headerProps={{
                headerLabel: {key: 'LoginReg.LoginPasscode.Title'},
                subTitleLabel: {key: 'LoginReg.LoginPasscode.Description'},
                closeIndicator: 'POP',
            }}
            secureText={true}
            onSubmit={onSubmit}
            loading={submitting}
        />
    );
};

export default React.memo(CardsSettingsTerminateVerficationCode);