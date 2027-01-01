import ScreenWithEnterAmount from "src/v2/components/templates/screens/screenWithEnterAmount";
import React, { useMemo } from "react";
import { BUTTON_APPEARANCE, BUTTON_TYPES } from "src/v2/components/atoms/button/constants";
import useController from "./controller";



const TopUpEnterAmount: React.FC = () => {
    const { onSubmit, amountSuggestions, flowType } = useController();

    const buttonProps = useMemo(() => {
        return {
            label: { key: 'General.Next' },
            appearance: BUTTON_APPEARANCE.LARGE,
        };

    }, [flowType]);

    return (
        <ScreenWithEnterAmount
            consumptionType="INCOMING"
            suggestedAmounts={amountSuggestions?.topupSuggestions}
            onSubmit={onSubmit}
            isDecimal={true}
            validateAmountOnSubmit={true}
            buttonProps={buttonProps} />
    );
}

export default React.memo(TopUpEnterAmount);