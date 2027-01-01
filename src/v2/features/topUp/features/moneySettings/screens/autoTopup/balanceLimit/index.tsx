import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import AmountInput from "src/v2/components/molecules/amountInput";
import Text from "src/v2/components/atoms/text";
import View from "src/v2/components/atoms/view";
import SuggestedAmounts from "src/v2/components/molecules/suggestedAmounts";
import { RouteProp, StackActions, useNavigation } from "@react-navigation/native";
import React, { useMemo } from "react";

import useBalanceLimitController from "./controller";
import { useTheme } from "src/Theme/useTheme";
import balanceLimit from "../../lowBalanceAlert/balanceLimit";
import { useStyle } from "src/Theme/useStyle";
import styles from "./styles";
import { Util } from "urpay/utils/index";

interface IBalanceLimitProps {
    route: RouteProp<{ params: { popOnNext?: boolean, onSubmitCallback?: () => void } }, 'params'>;
}
const BalanceLimit: React.FC<IBalanceLimitProps> = ({ route }) => {
    const { popOnNext, onSubmitCallback } = route.params || {};
    const { AppStylesV2 } = useTheme();
    const viewStyle = useStyle(styles);
    const { onSubmit, blanceLimit ,setBlanceLimit, autoTopupAmountRange, suggestedAmounts, handleSuggestedAmountSelect} = useBalanceLimitController(popOnNext, onSubmitCallback);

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
                    disabled: blanceLimit === 0
                },
                children: renderSuggestedAmounts
            }}
        >
            <View style={{alignItems:'center', justifyContent:'center',gap:16,marginTop:32}}>        
            <AmountInput
                initialValue={blanceLimit.toString()}
                onChangeText={(text) => setBlanceLimit(Number(text))}
                currency="SAR"
                currencySize="XXXXL"
                textSize="XXXXL"
                isDecimal={true}
            />
            <Text label={{key:'neoC&P.BalanceL.Des1',interpolationMap:{amount1: Util.Functions.MoneyFormat(autoTopupAmountRange?.minWalletAmountLimit || 100), value: Util.Functions.MoneyFormat(autoTopupAmountRange?.maxWalletAmountLimit || 5000)}}} align="center" textSize="XS" color={AppStylesV2.neutrals_500}/>
            </View>
        </ScreenWithScroll>
    )   
}

export default BalanceLimit;