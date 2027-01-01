import { useCallback} from "react";

import { useNavigation } from "@react-navigation/native";
import { PrivateRoutes } from "src/routes/RoutesList";
import { useTopupContext } from "../../../../context/topupContext";


const useController = () => {
      const navigation = useNavigation();
      const { setCardInfo } = useTopupContext();
      const navigationAction = useCallback(() => {
        (navigation as any).navigate(PrivateRoutes.TOPUP.ADD_NEW_CARD);
      }, []);
    
      const onSuccess = useCallback((data: any) => {
        setCardInfo({
          cardNumber: data.cardNumber,
          cardHolderName: data.cardHolderName,
          expiryDate: data.expiry,
        });
        (navigation as any).navigate(PrivateRoutes.TOPUP.ADD_NEW_CARD, {cardInfo: data});
      }, []);

    return {
   
        navigationAction,
        onSuccess,
    };
};

export default useController;