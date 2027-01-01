import ScreenWithEnterAmount from "src/v2/components/templates/screens/screenWithEnterAmount";
import React, { useMemo } from "react";
import { BUTTON_APPEARANCE, BUTTON_TYPES } from "src/v2/components/atoms/button/constants";
import useController from "./controller";
import { useTheme } from "src/Theme/useTheme";



const ApplePayEnterAmount: React.FC = () => {
    const { onSubmit, amountSuggestions, flowType, amount } = useController();
    const { AppStylesV2 } = useTheme();

    const buttonProps = useMemo(() => {
        return {
            type: BUTTON_TYPES.PRIMARY_DEFAULT,
            iconName: 'AppleLogo1',
            iconFill: AppStylesV2.light,
            appearance: BUTTON_APPEARANCE.LARGE,
            iconSize: 50,
            expandedIcon: true,
            style: {
                backgroundColor: AppStylesV2.dark,
                paddingHorizontal: 0,
                paddingVertical: 0,
            },
        };

    }, [flowType, AppStylesV2, amount]);

    return (
        <ScreenWithEnterAmount
            consumptionType="INCOMING"
            suggestedAmounts={amountSuggestions?.topupSuggestions}
            isDecimal={true}
            onSubmit={onSubmit}
            buttonProps={buttonProps} />
    );
}

export default React.memo(ApplePayEnterAmount);