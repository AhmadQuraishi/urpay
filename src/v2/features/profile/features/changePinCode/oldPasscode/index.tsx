import { useCallback, useState } from "react";
import ScreenWithVerificationCode from "src/v2/components/templates/screens/screenWithVerificationCode";
import { Util } from "urpay/utils/index";
import { useTranslation } from "react-i18next";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import useController from "./controller";
const OldPasscodeScreen: React.FC = () => {
    const { isLoading, onSubmit } = useController();

    return (
        <ScreenWithVerificationCode
            loading={isLoading}
            headerProps={{
                headerLabel: { key: 'CurrentPINCode.Title' },
                subTitleLabel: { key: 'CurrentPINCode.Des' },
                closeIndicator: 'POP'
            }}
            secureText={true}
            onSubmit={onSubmit}
        />
    )
}

export default React.memo(OldPasscodeScreen);