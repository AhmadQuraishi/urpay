import React from "react";
import ScreenWithSuccess from "src/v2/components/templates/screens/screenWithSuccess";
import useController from "./controller";

const LocalRechargeSuccess: React.FC = () => {
    const { handlePayNow, handlePayLater } = useController();

    return (
        <ScreenWithSuccess
            titleLabel={{ key: "SuccessMsg.Title" }}
            messageLabel={{ key: "neoC&P.TeleRecM.SuccessMsg1" }}
            primaryButton={{
                label: { key: "General.Done" },
                onPress: handlePayNow,
            }}
            // secondaryButton={{
            //     label: { key: "RechargeMore.Button" },
            //     onPress: handlePayLater,
            // }}
        />
    );
};

export default React.memo(LocalRechargeSuccess);

