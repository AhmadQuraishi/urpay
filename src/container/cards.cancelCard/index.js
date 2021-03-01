// @flow
import * as React from "react";
import { Animated, View } from "react-native";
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
import style from "../cards/style";



export const Card_Cancel = (props: Props) => {
  const reduxState: ReducerTypes = useSelector(state => state);
  const { t } = useTranslation();
  const [cardsDetails, setCardsDetails] = React.useState(props.route.params.cardDetails);
  const dispatch = useDispatch();
  //if the user clicks on back we will redirect to login page
  React.useEffect(() => {
    callAPI();
  }, []);

  const callAPI = async () => {


    try {
      console.log({

        UserId: reduxState.UserDetails.consumerId,
        CustomerId: reduxState.UserDetails.consumerId,
        VPAN: props.route.params.vPan,

      });
      const response = API.API_Calls.Cards.cardCancel({
        UserId: reduxState.UserDetails.consumerId,
        CustomerId: reduxState.UserDetails.consumerId,
        VPAN: props.route.params.vPan,
      });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));


          return;
        } else {

        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));

        return;
      }

  };


  const goBack = () => {
    props.navigation.goBack();
  };
  return (
    <View style={{ flex: 1 }}>
      <AppHeader headerText={t("cards.cancelCard")} leftIcon={{ icon: "Back", action: goBack }}
                 style={{ backgroundColor: AppStyles.primary_color_2 }}>
        {/*<Cards_CreditCard2 type={"VISA"}*/}
        {/*                   cardNum={cardInfo.cardDetails.responseCardIdentifier.vPan}*/}
        {/*                   userName={cardInfo.cardDetails.embossingName}*/}
        {/*                   maskPan={cardInfo.cardDetails.responseCardIdentifier.maskedPan}*/}
        {/*                   style={style.cards} key={index}*/}
        {/*                   cardDetails={cardDetailsProp}*/}
        {/*                   onDetailsPress={navigateToDetails}*/}
        {/*/>*/}

      </AppHeader>


    </View>
  );
};
