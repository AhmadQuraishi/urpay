import { useCallback } from "react";
import { useNavigation } from "@react-navigation/native";
import { useRoute } from "@react-navigation/native";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { Util } from "urpay/utils/index";
import { SetToast } from "urpay/redux/redux.actions";
import API from "urpay/api";
import { PrivateRoutes } from "src/v2/routes/RoutesList";

const useController = () => {
    const navigation = useNavigation<any>();
    const route = useRoute();
    const { oldPasscode } = route.params as { oldPasscode: string };
    const [isLoading, setIsLoading] = useState(false);
    const { t } = useTranslation();
    const dispatch = useDispatch();
  
    const onSubmit = useCallback(async (otp: string) => {
      setIsLoading((prevState) => !prevState);
      try {
        console.log('NewPasscodeScreen', otp);
        if (Util.Functions.PasscodeValidation(otp) === false) {
          console.log('NewPasscodeScreen , PasscodeValidation', otp);
          setIsLoading((prevState) => !prevState);
          dispatch(SetToast(t('authentication.messages.21'), 'warning'));
          return;
        }
        if (otp === oldPasscode) {
          setIsLoading((prevState) => !prevState);
          // "Your new passcode must be different from the ones you used before"
          dispatch(SetToast(API.getErrorMessage('E700017'), 'warning'));
          return;
        }
        navigation.navigate(PrivateRoutes.DASHBOARD.CHANGE_PIN_CODE_CONFIRM, { oldPasscode: oldPasscode, newPasscode: otp });
  
      } catch (e) {
        console.log('NewPasscodeScreen', e);
        setIsLoading((prevState) => !prevState);
      }
    }, [dispatch, navigation, oldPasscode, t]);
    return {
        isLoading,
        onSubmit: onSubmit
    }
}

export default useController;