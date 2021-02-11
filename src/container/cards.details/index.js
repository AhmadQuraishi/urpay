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

type Props = {};

export const Cards_Details = (props: Props) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [data, setData] = React.useState(null);
  const reduxState: ReducerTypes = useSelector(state => state);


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

      <View style={style.rowContainer}>

        <View style={style.columnOne}>
          <Text style={style.title}>CashBack Earned</Text>
          <Text style={style.title2}>$$$</Text>
        </View>
        <View style={style.columnLine}></View>
        <View style={style.columnTwo}>
          <Text style={style.title}>Renews On</Text>
          <Text style={style.title2}>22/3333</Text>
        </View>
      </View>


    </View>
  );
};



