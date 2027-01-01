import { useTopupContext } from "../../../../../context/topupContext";
import { StackActions, useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { useCallback, useMemo, useState } from "react";
import { SetToast } from "urpay/redux/redux.actions";
import { Util } from "urpay/utils/index";
import { PrivateRoutes } from "src/v2/routes/RoutesList";

const useTopupAmountController = (popOnNext?: boolean, onSubmitCallback?: () => void) => {  
    const { amount, setAmount, autoTopupDetails, autoTopupAmountRange } = useTopupContext();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const [submitting, setSubmitting] = useState(false);

    const onSubmit = useCallback(async () => {
        // Get min/max limits from autoTopupDetails, fallback to defaults if not available
        const minLimit = autoTopupAmountRange?.minAutoTopupAmountLimit || 100;
        const maxLimit = autoTopupAmountRange?.maxAutoTopupAmountLimit || 5000;
        
        if (amount < minLimit || amount > maxLimit) {
            dispatch(
                SetToast(
                    t('Topup.AutoTopup.ErrorMsg', {
                        amount1: Util.Functions.MoneyFormat(minLimit),
                        amount2: Util.Functions.MoneyFormat(maxLimit),
                    }),
                    'danger'
                )
            );
            return;
        }
        if (popOnNext) {
            if (onSubmitCallback) {
                onSubmitCallback();
            }
            navigation.dispatch(StackActions.pop());
            
          } else {
            navigation.navigate(PrivateRoutes.AUTO_TOPUP.CONFIRMATION as never);
          }
    }, [amount, autoTopupDetails, dispatch, t, popOnNext, onSubmitCallback, navigation]);

    const suggestedAmounts = useMemo(() => {
        return Util.RemoteConfig.getTopUpAmountSuggestions()?.topupSuggestions;
    }, []);

    const handleSuggestedAmountSelect = useCallback((value: string | number) => {
        setAmount(Number(value));
    }, [setAmount]);

    return {
        amount,
        setAmount,
        onSubmit,
        autoTopupAmountRange,
        suggestedAmounts,
        handleSuggestedAmountSelect,
    }
}

export default useTopupAmountController;