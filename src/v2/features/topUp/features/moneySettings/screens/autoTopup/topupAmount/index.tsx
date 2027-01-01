import AmountInput from "src/v2/components/molecules/amountInput";
import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import Text from "src/v2/components/atoms/text";
import View from "src/v2/components/atoms/view";
import SuggestedAmounts from "src/v2/components/molecules/suggestedAmounts";
import { useTheme } from "src/Theme/useTheme";
import { RouteProp } from "@react-navigation/native";
import useTopupAmountController from "./controller";
import React, { useMemo } from "react";
import { Util } from "urpay/utils/index";
interface ITopupAmountProps {
    route: RouteProp<{ params: { popOnNext?: boolean, onSubmitCallback?: () => void } }, 'params'>;
}
const TopupAmount: React.FC<ITopupAmountProps> = ({ route }) => {
    const { popOnNext, onSubmitCallback } = route.params || {};
    const { onSubmit, amount, setAmount, autoTopupAmountRange, suggestedAmounts, handleSuggestedAmountSelect } = useTopupAmountController(popOnNext, onSubmitCallback);
    const {AppStylesV2} = useTheme();

    const renderSuggestedAmounts = useMemo(() => {
        if (!suggestedAmounts || suggestedAmounts.length === 0) return null;
        return (
            <View style={{ marginHorizontal: 16, marginTop: 16 }}>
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
            headerLabel: {key: "neoC&P.TopupA.Title1"},
            closeIndicator: 'POP',
        }}
        enableKeyboardAvoidance={true}
        footerProps={{
            primaryButton: {
                label: {key: "General.Next"},
                onPress: onSubmit,
                disabled: amount === 0
            },
            children: renderSuggestedAmounts
        }}
      >
        <View style={{alignItems:'center', justifyContent:'center',gap:16,marginTop:32}}>
        <AmountInput
            initialValue={amount.toString()}
            onChangeText={(text) => setAmount(Number(text))}
            currency="SAR"
            currencySize="XXXXL"
            textSize="XXXXL"
            isDecimal={true}
        />
        <Text label={{key:'neoC&P.TopupA.Des1',interpolationMap:{max: Util.Functions.MoneyFormat(autoTopupAmountRange?.maxAutoTopupAmountLimit || 5000),min: Util.Functions.MoneyFormat(autoTopupAmountRange?.minAutoTopupAmountLimit || 100)}}} align="center" textSize="XS" color={AppStylesV2.neutrals_500}/>
        </View>
      </ScreenWithScroll>
    )
}

export default React.memo(TopupAmount);