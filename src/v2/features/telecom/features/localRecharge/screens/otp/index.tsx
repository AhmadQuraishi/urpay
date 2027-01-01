import React from "react";
import ScreenWithOTP from "src/v2/components/templates/screens/screenWithOTP";
import useController from "./controller";

const LocalRechargeOTP: React.FC = () => {
    const { otpData, handleCompleteOTP, loading } = useController();

    return (
        <ScreenWithOTP
            data={otpData as any}
            onCompleteOTP={handleCompleteOTP}
            loading={loading}
        />
    );
};

export default React.memo(LocalRechargeOTP);

