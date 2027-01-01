import React from 'react';
import ScreenWithVerificationCode from 'src/v2/components/templates/screens/screenWithVerificationCode';
import useController from './controller';

const EnableBiometricScreen: React.FC = () => {
    const { isLoading, onSubmit } = useController();

    return (
        <ScreenWithVerificationCode
            
            loading={isLoading}
            secureText = {true}
            headerProps={{
                closeIndicator: 'POP',
                headerLabel: { key: 'neopProfile.Security.EnableBiometric.Title' },
                subTitleLabel: { key: 'neopProfile.Security.EnableBiometric.Description' },
            }}
            onSubmit={onSubmit}
        />
    );
};

export default React.memo(EnableBiometricScreen);
