import useCardIssuanceOTPController from "./controller";
import React from "react";
import ScreenWithOTP from "src/v2/components/templates/screens/screenWithOTP";

const CardIssuanceOTP: React.FC = () => {

    const { onSubmit, purpose } = useCardIssuanceOTPController();

    return (
        <ScreenWithOTP secureText={false} sms={true}
            data={{
                purpose: purpose,
            }} onCompleteOTP={onSubmit} />
    )
}

export default React.memo(CardIssuanceOTP);