// @flow
import * as React from "react";
import { Text, StyleSheet, View, ScrollView, Animated, TouchableOpacity, Dimensions } from "react-native";
import { useTranslation } from "react-i18next";
import style from "./style";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { Util } from "../../util";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import { AppStyles } from "../../App.style";
import { AddCardButton } from "../../components/AddCardButton";
import Card from "../../components/Card";
import Icon from "../../components/Icons";

type Props = {};

export const Cards_Details = (props: Props) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [data, setData] = React.useState(null);
  const reduxState: ReducerTypes = useSelector(state => state);


  const changePin = () => {

  };
  const lockCard = () => {

  };
  const cancelCard = () => {

  };
  const actions = [{
    label: t("changePin"),
    icon: "Share",
    action: changePin,
  }, {
    label: t("lockCard"),
    icon: "Share",
    action: lockCard,
  }, {
    label: t("cancelCard"),
    icon: "Share",
    action: cancelCard,
  }];


  React.useEffect(() => {
    callAPIDetails(props.vPan);
  }, []);


  const callAPIDetails = async (vPan) => {
    try {

      const response = await API.API_Calls.Cards.getCardsDetails({
        cardId: vPan,
        customerCode: reduxState.UserDetails.consumerId,
      });
      if (response.withError === true) {
        console.log("ERROR WITH RESPONSE __________________");
        dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
      } else {
        console.log("ERROR WHEN CALLING __________________");
        setData(response.body);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
    }
  };
  const goBack = () => {

  };
  return (

    <View style={style.mainContainer}>

      <View style={style.addApple}><Text style={style.appleText}>{"APPLE WALLET"}</Text></View>
      <View style={style.actionsContainer}>
        {
          actions.map((action, index) => (
            <TouchableOpacity key={index} onPress={action.action}
                              style={style.actionContainer}>
              <Icon name={action.icon} width={20} height={20}
                    fill={AppStyles.base_color_2} />
              <Text weight={"regular"} size={5}
                    style={{
                      color: AppStyles.base_color_2,
                      marginTop: 2,
                    }}>{action.label}</Text>
            </TouchableOpacity>))
        }</View>
      <Card style={style.marketPlaceContainer}>
      </Card>

    </View>


  );
};



