import { PrivateRoutes } from "src/v2/routes/RoutesList";
import { useCallback } from "react";
import { useNavigation } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { Util } from "urpay/utils/index";
import React, { useState } from "react";

const useController = () => {
    const [isLoading, setIsLoading] = useState(false);
    const {i18n} = useTranslation();
    const navigation = useNavigation<any>();
    
    const onSubmit = useCallback(async (otp: string) => {
        return new Promise(async (resolve, reject) => {
          setIsLoading((loading) => !loading);
          try {
            const isValid = await Util.SharedProcess.softLogin({
              passcode: otp,
              lang: i18n.language,
              persistKeys: ['familyRequestsPendingLastSeen'],
            });
            if (!isValid) {
              reject();
              setIsLoading((loading) => !loading);
              return;
            }

            navigation.navigate(PrivateRoutes.DASHBOARD.CHANGE_PIN_CODE_NEW_PASSCODE,{oldPasscode: otp});


          } catch (e) {
            console.error('LoginProcess', e);
            reject();
          } finally {
            setIsLoading(false);
          }
        });
      }, []);

    return {
        isLoading,
        onSubmit,
    }
}

export default useController;