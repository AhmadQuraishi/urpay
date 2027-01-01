import React, { useMemo } from "react";
import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import View from "src/v2/components/atoms/view";
import AmountInput from "src/v2/components/molecules/amountInput";
import Text from "src/v2/components/atoms/text";
import SuggestedAmounts from "src/v2/components/molecules/suggestedAmounts";
import { useTheme } from "src/Theme/useTheme";
import useLowBalanceBalanceLimitController from "./controller";
import { RouteProp } from "@react-navigation/native";
import { useStyle } from "src/Theme/useStyle";
import styles from "./styles";
import { Util } from "urpay/utils/index";

interface ILowBalanceBalanceLimitProps {
   
}

const LowBalanceBalanceLimit: React.FC<ILowBalanceBalanceLimitProps> = () => {
    const { AppStylesV2 } = useTheme();
    const viewStyle = useStyle(styles);
    const { onSubmit, lowBalanceLimit, setLowBalanceLimit, submitting, lowBalanceAlertData, suggestedAmounts, handleSuggestedAmountSelect } = useLowBalanceBalanceLimitController();

    const renderSuggestedAmounts = useMemo(() => {
        if (!suggestedAmounts || suggestedAmounts.length === 0) return null;
        return (
            <View style={viewStyle.suggestedAmountsContainer}>
                <SuggestedAmounts
                    onSelect={handleSuggestedAmountSelect}
                    amounts={suggestedAmounts}
                />
            </View>
        );
    }, [suggestedAmounts, handleSuggestedAmountSelect]);

    return (
        <ScreenWithScroll
            headerProps={{
                headerLabel: {key: "neoC&P.BalanceL.Title1"},
                closeIndicator: 'POP',
            }}
            enableKeyboardAvoidance={true}
            footerProps={{
                primaryButton: {
                    label: {key: "General.Next"},
                    onPress: onSubmit,
                    loading: submitting,
                },
                children: renderSuggestedAmounts
            }}
        >
            <View style={viewStyle.container}>        
            <AmountInput
                isDecimal={true}
                initialValue={lowBalanceLimit.toString()}
                onChangeText={(text) => setLowBalanceLimit(Number(text))}
                currency="SAR"
                currencySize="XXXXL"
                textSize="XXXXL"
            />
            <Text label={{key:'neoC&P.BalanceL.Des1',interpolationMap:{amount1: Util.Functions.MoneyFormat(lowBalanceAlertData?.minAmountLimit || 100), value: Util.Functions.MoneyFormat(lowBalanceAlertData?.maxAmountLimit || 5000)}}} align="center" textSize="XS" color={AppStylesV2.neutrals_500}/>
            </View>
        </ScreenWithScroll>
    )   
}

export default React.memo(LowBalanceBalanceLimit);

