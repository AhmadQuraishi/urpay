import ScreenWithScroll from "src/v2/components/templates/screens/screenWithScroll";
import PaymentMethod from "../../components/paymentMethod";
import React, { useEffect } from "react";
import View from "src/v2/components/atoms/view";
import Button from "src/v2/components/atoms/button";
import { useStyle } from "src/Theme/useStyle";
import styles from "./styles";
import useController from "./controller";
import { RouteProp } from "@react-navigation/core";
import { useTopupContext } from "../../context/topupContext";


interface ITopUpLandingProps {
  route: RouteProp<
    {
      params: {
        backToPage?: string;
      };
    },
    'params'
  >;
}
const TopUpLanding: React.FC<ITopUpLandingProps> = ({ route }) => {
  const viewStyle = useStyle(styles);
  const { paymentMethods, isLoading, navigateToSettings } = useController(viewStyle);
  const { setBackToPage } = useTopupContext();
  const backToPage = route.params?.backToPage;

  useEffect(() => {
    if (backToPage) {
      setBackToPage(backToPage);
    }
  }, [backToPage]);
  return (

    <ScreenWithScroll

      headerProps={{
        headerLabel: { key: "neoC&P.TopupM.Title1" },
        subTitleLabel: { key: "neoC&P.TopupM.Des1" },
        closeIndicator: 'POP',

      }}

    >
      <View style={viewStyle.optionsContainer}>
        {paymentMethods.map((paymentMethod) => (
          <PaymentMethod
            titleLabel={paymentMethod.titleLabel}
            subTitleLabel={paymentMethod.subTitleLabel}
            icons={paymentMethod.icons}
            onPress={paymentMethod.onPress}
            amount={paymentMethod.amount}
            skeleton={isLoading}
          />
        ))}
        <Button
          iconName="settingsOutlined#revamp"
          label={{ key: "AddMoneySetting.Button" }}
          type="tertiary_default"
          onPress={navigateToSettings}
        />

      </View>

    </ScreenWithScroll>

  );
};

export default React.memo(TopUpLanding);