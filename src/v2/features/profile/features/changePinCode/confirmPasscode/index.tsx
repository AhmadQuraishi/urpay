import React from "react";
import ScreenWithVerificationCode from "src/v2/components/templates/screens/screenWithVerificationCode";
import useController from "./contoller";

const ConfirmPasscodeScreen: React.FC = () => {
    const { onSubmit } = useController();


    return (
        <ScreenWithVerificationCode
            headerProps={{
                headerLabel: { key: 'ConfirmPinCode.Title' },
                subTitleLabel: { key: 'ConfirmPinCode.Des' },
                closeIndicator: 'POP'
            }}
            secureText={true}
            onSubmit={onSubmit}
        />
    )
}

export default React.memo(ConfirmPasscodeScreen);