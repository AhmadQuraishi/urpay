// @flow
import * as React from "react";
import { View } from "react-native";
import { Pages_SuccessPage } from "../../components/Pages.SuccessPage";
import { useTranslation } from "react-i18next";
import { Beneficiaries_SendMoney } from "../sendMoney.beneficiaries.create";
import type { BeneficiaryDataTobeSharedType } from "../sendMoney.beneficiaries.create/local.otherBanks";
import { Beneficiary_Send } from "../sendMoney.beneficiaries.send";
import { PrivateRoutes as PRV_Routes, PrivateRoutes } from "../../routes/RoutesList";

type Props = {
  route: {
    params: {
      id: string,
      data: BeneficiaryDataTobeSharedType
    }
  }
};
export const Change_PinCode_Passcode_Success = (props: Props) => {
  const { t } = useTranslation();
  const [showSendMoney, setShowSendMoney] = React.useState(false);
  // const amount = props.route.params.amt;

  const closePage = () => {
    console.log("props.route.params.cardDetails")
    console.log(props.route.params.cardDetails)
    props.navigation.navigate(PrivateRoutes.CARDS.CARD_DETAILS, {
      cards: props.route.params.cardDetails,
    });
  };

  const sendMoney = () => {
    // setShowSendMoney(true);
  };


  return (
    <>
      <Pages_SuccessPage closeAction={closePage} type={"changePin"}
                         message={t("cards.messages.6")}
      />

    </>
  );
};
