import { useNavigation, useRoute } from "@react-navigation/native";
import { useCallback } from "react";
import { PrivateRoutes } from "src/v2/routes/RoutesList";

const useCardIssuanceSetPinController = () => {
    const navigation = useNavigation();
    const route = useRoute();

    const onSubmit = useCallback((pin: string) => {
        const params = (route?.params as any) || {};
        (navigation as any).navigate(PrivateRoutes.CARDS.ISSUANCE.CONFIRM_PIN, {
            ...params,
            pin,
        });
    }, [route?.params]);
    
    return {
        onSubmit,
    }
}

export default useCardIssuanceSetPinController;