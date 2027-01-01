import { CommonActions, StackActions, useNavigation } from "@react-navigation/native";
import React from "react";
import ScreenWithSuccess from "src/v2/components/templates/screens/screenWithSuccess";
import { useTopupContext } from "src/v2/features/topUp/context/topupContext";
import { PrivateRoutes } from "src/v2/routes/RoutesList";

const AutoTopupSuccess: React.FC = () => {

  const navigation = useNavigation();
  const { amount } = useTopupContext();

  const onPressDone = () => {

    navigation.dispatch(
      CommonActions.reset({
        index: 2, // this reset the Navigation stack and keep this routes the index is the current screen
        routes: [
          { name: PrivateRoutes.TOPUP.TOPUP_LANDING },
          { name: PrivateRoutes.TOPUP.SETTINGS },
          { name: PrivateRoutes.AUTO_TOPUP.SETTINGS },
        ],
      })
    );
  };

  return (
    <ScreenWithSuccess
      titleLabel={{ key: 'SuccessMsg.Title' }}
      messageLabel={{ key: 'neoC&P.ConfDD.SuccessMsg1', interpolationMap: { value: amount } }}
      primaryButton={{ label: { key: "General.Done" }, onPress: onPressDone }}
      screenStyle={{ style: { padding: 0 } }}
    />
  );
};

export default React.memo(AutoTopupSuccess);