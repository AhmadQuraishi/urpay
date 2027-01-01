import { useTheme } from "src/Theme/useTheme";
import { CommonActions, StackActions, useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { useCallback, useMemo, useState } from "react";
import { useTopupContext } from "../../../../../context/topupContext";
import { Util } from "urpay/utils/index";
import { SetToast } from "urpay/redux/redux.actions";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import API from "src/api";
import { getUserWallets } from "urpay/redux/redux.selectors";

const useLowBalanceBalanceLimitController = () => {  
    const {lowBalanceLimit, setLowBalanceLimit, lowBalanceAlertData,autoTopupAmountRange} = useTopupContext();
    const [submitting, setSubmitting] = useState(false);
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const userWallets = useSelector(getUserWallets);

    const onSubmit = useCallback(async () => {
        // Get min/max limits from lowBalanceAlertData, fallback to defaults if not available
        const minLimit = lowBalanceAlertData?.minAmountLimit || 100;
        const maxLimit = lowBalanceAlertData?.maxAmountLimit || 5000;

        
        if (lowBalanceLimit < minLimit || lowBalanceLimit > maxLimit) {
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
          onChangeBalanceLimit();
    }, [lowBalanceLimit, lowBalanceAlertData, dispatch, t, navigation]);


    const onChangeBalanceLimit = useCallback(async () => {
      try {
        setSubmitting(true);
        const response = await API.API_Calls.TopUp.UpdateTopupReminder({
          walletNumber: userWallets[0]?.id,
          isNotificationEnabled: true,
          userMinimumBalance: Number(lowBalanceLimit),
        });
        if (response.withError) {
          throw response;
        }
        dispatch(SetToast(t('Topup.Notifications.SuccessMsg'), 'success'));
        navigation.dispatch(
          CommonActions.reset({
            index: 2, // this reset the Navigation stack and keep this routes the index is the current screen
            routes: [
              {name: PrivateRoutes.TOPUP.TOPUP_LANDING},
              {name: PrivateRoutes.TOPUP.SETTINGS},
              { name: PrivateRoutes.TOPUP.LOW_BALANCE_ALERT.SETTINGS }, 
            ],
          })
        );
      } catch (e: any) {
        console.error({ onChangeBalanceLimitError: e, message: e?.message });
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      } finally {
        setSubmitting(false);
      }
    }, [ userWallets, dispatch, lowBalanceLimit, t, navigation]);

    const suggestedAmounts = useMemo(() => {
        return Util.RemoteConfig.getTopUpAmountSuggestions()?.topupSuggestions;
    }, []);

    const handleSuggestedAmountSelect = useCallback((value: string | number) => {
        setLowBalanceLimit(Number(value));
    }, [setLowBalanceLimit]);
    
    return {
        onSubmit,
        lowBalanceLimit,
        setLowBalanceLimit,
        submitting,
        autoTopupAmountRange,
        suggestedAmounts,
        handleSuggestedAmountSelect,
        lowBalanceAlertData
    }
}

export default useLowBalanceBalanceLimitController;

