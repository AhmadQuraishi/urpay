// @flow
import * as React from "react";
import { Animated, View, Text } from "react-native";
import Passcode from "../../components/Passcode";
import { Loader } from "../../components/Loader";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { SetLoginProcessDataAction } from "../../redux/redux.actions/loginProcessActions";
import { Util } from "../../util";
import { useTranslation } from "react-i18next";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import { PrivateRoutes, PublicRoutes } from "../../routes/RoutesList";
import { AppStyles } from "../../App.style";
import { AppHeader } from "../../components/AppHeader";
import { Tabs } from "../../components/Tabs";
import { Cards_CreditCard2 } from "../../components/Cards.CreditCard2";
import { Cards_Pockets } from "../cards.pockets";
import style from "../cards/style";
import { Field } from "formik";
import i18n from "../../i18next/i18n";
import Button from "../../components/Button";
import FormBody from "../../components/FormBody";
import { Form } from "../../components/Form";
import InputField from "../../components/inputFields/TextInputField";


export const Card_Dispute_List = (props: Props) => {
  const reduxState: ReducerTypes = useSelector(state => state);
  const { t } = useTranslation();
  const [cardsDetails, setCardsDetails] = React.useState(props.route.params.cardDetails);
  const dispatch = useDispatch();
  React.useEffect(() => {
    callAPI();
  }, []);

  const cancel = () => {

  };


  const callAPI = async (val) => {
    console.log(props.route.params.vPan);
    try {
      const response = await API.API_Calls.Cards.cardClaimsInquiry({
          customerCode: reduxState.UserDetails.consumerId,
          cardId: props.route.params.vPan,
        },
      );

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
        console.log("WE REACHED AFTER TH API OF LOCK BUT WITH AN ERROR");
        return;
      } else {
        dispatch(SetToast("list is displaying", "success"));
        console.log("called successfully");
        console.log(response);

      }
    } catch (e) {
      console.log("first catch");
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
      return;
    }


  };

  const goBack = () => {
    props.navigation.goBack();
  };
  return (
    <View style={{ flex: 1, backgroundColor: AppStyles.body_bg_color_4 }}>
      <AppHeader headerText={t("cards.disputeList")} leftIcon={{ icon: "Back", action: goBack }}
                 style={{ backgroundColor: AppStyles.primary_color_2 }} />
      <View>
        <View style={{ paddingVertical: 20 }}>
          <Text size={6} weight={"bold"}
                style={{ color: AppStyles.base_color_5, marginLeft: 20, padding: 15 }}>{t("cards.selectedCard")}</Text>
          <View>
            <Cards_CreditCard2 type={"VISA"}
                               cardNum={props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan}
                               userName={props.route.params.cardDetails.cardDetailsList[0].cardDetails.fullName}
                               maskPan={props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.maskedPan}
                               style={style.cards} key={0}
            />
            <Cards_Pockets cardInfo={props.route.params.cardDetails}
                           cardStatus={props.route.params.cardDetails.cardDetailsList[0].cardDetails.cardStatus}
                           cardProdact={props.route.params.cardDetails.cardDetailsList[0].cardProduct.productCode}
                           cardType={props.route.params.cardDetails.cardDetailsList[0].cardDetails.userData}
                           accountDetailsList={props.route.params.cardDetails.accountDetailsList} />
          </View>
          <View style={{ borderTopWidth: 1, borderTopColor: AppStyles.base_color_7, padding: 15 }}>
            <Text size={6} weight={"bold"} style={{
              color: AppStyles.base_color_5,
              marginLeft: 20,
              padding: 15,
            }}>{t("cards.disputeTransaction")}</Text></View>

        </View>
      </View>

    </View>
  );
};
