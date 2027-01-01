import { useTheme } from "src/Theme/useTheme";
import { StackActions, useNavigation } from "@react-navigation/native";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { useCallback, useMemo, useState } from "react";
import { useTopupContext } from "../../../../../context/topupContext";
import { Util } from "urpay/utils/index";
import { SetToast } from "urpay/redux/redux.actions";
import { PrivateRoutes } from "src/v2/routes/RoutesList";

const useBalanceLimitController = (popOnNext?: boolean, onSubmitCallback?: () => void) => {  
    const {blanceLimit, setBlanceLimit, autoTopupDetails, autoTopupAmountRange} = useTopupContext();
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const {t} = useTranslation();

    const onSubmit = useCallback(async () => {
        // Get min/max limits from autoTopupDetails, fallback to defaults if not available
        const minLimit = autoTopupAmountRange?.minWalletAmountLimit || 100;
        const maxLimit = autoTopupAmountRange?.maxWalletAmountLimit || 5000;
        
        if (blanceLimit < minLimit || blanceLimit > maxLimit) {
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
            navigation.navigate(PrivateRoutes.AUTO_TOPUP.TOPUP_AMOUNT as never);
          }
    }, [blanceLimit, autoTopupDetails, dispatch, t, popOnNext, onSubmitCallback, navigation]);

    const suggestedAmounts = useMemo(() => {
        return Util.RemoteConfig.getTopUpAmountSuggestions()?.topupSuggestions;
    }, []);

    const handleSuggestedAmountSelect = useCallback((value: string | number) => {
        setBlanceLimit(Number(value));
    }, [setBlanceLimit]);

    return {
        onSubmit,
        blanceLimit,
        setBlanceLimit,
        autoTopupAmountRange,
        suggestedAmounts,
        handleSuggestedAmountSelect,
    }
}

export default useBalanceLimitController;