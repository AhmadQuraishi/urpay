import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { SetToast } from "urpay/redux/redux.actions/setToast";
import { useCardsContext } from "../../../context";
import { useCallback } from "react";
const useCardIssuanceConfirmPinController = (pin: string) => {
    const dispatch = useDispatch();
    const { t } = useTranslation();
    const navigation = useNavigation();
    const { setConfirmPin } = useCardsContext();

    const onSubmit = useCallback((passcode: string) => {
        console.log('passcode', passcode);
        console.log('pin', pin);
        if (passcode !== pin) {
            dispatch(SetToast(t('cards.messages.20'), 'warning'));
            return;
        }
        setConfirmPin(passcode);
        navigation.navigate(PrivateRoutes.CARDS.ISSUANCE.OTP as never);
    }, []);

    return {
        onSubmit: onSubmit
    }
}

export default useCardIssuanceConfirmPinController;