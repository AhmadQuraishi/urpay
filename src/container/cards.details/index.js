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
import { CardDetailsContext } from "../cards";

type Props = {};

export const Cards_Details = (props: Props) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const cardDetailsContext = React.useContext(CardDetailsContext);
  const [data, setData] = React.useState(null);
  const reduxState: ReducerTypes = useSelector(state => state);

  React.useEffect(() => {
    console.log(cardDetailsContext.cardDetails);
  }, []);


  const changePin = () => {

  };
  const lockCard = () => {

  };
  const cancelCard = () => {

  };
  const actions = [{
    label: t("general.changePin"),
    icon: "Share",
    action: changePin,
  }, {
    label: t("general.lockCard"),
    icon: "Share",
    action: lockCard,
  }, {
    label: t("general.cancelCard"),
    icon: "Share",
    action: cancelCard,
  }];

  const actionsList = [{
    label: t("SECURITY"),
    elements: [
      {
        title: t("Payment Control"),
        summary: t("Personalize limits & security preferences"),
        action: changePin,
      }],
  }, {
    label: t("MANAGMENT"), elements: [
      {
        title: t("Automatic Funding"),
        summary: t("Auto withdrawel settings for insufficient funds"),
        action: changePin,
      }
      , {
        title: t("Request a replacment"),
        summary: t("is your card lost or stolens"),
        action: changePin,
      },
      {
        title: t("Disputes"),
        summary: t("Manage and track your claims"),
        action: changePin,
      }],
  }];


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


      <Card style={style.functionPlaceContainer}>
        {actionsList.map(elm => (
          <View>
            <Text weight={"regular"} size={5}
                  style={{
                    color: AppStyles.base_color_4,
                    marginTop: 2,
                    marginHorizontal: 15,

                  }}>{elm.label}</Text>
            {elm.elements.map(elements => (
              <TouchableOpacity onPress={changePin.action}
                                style={style.actionContainer}>
                <View><Text weight={"regular"} size={3}
                            style={{
                              color: AppStyles.base_color_3,
                              marginTop: 2,
                            }}>{elements.title}</Text>
                  <Text weight={"regular"} size={3}
                        style={{
                          color: AppStyles.base_color_1,
                          marginTop: 2,
                        }}>{elements.summary}</Text></View>

                <Icon name={"Arrow"} width={20} height={20}
                      fill={AppStyles.base_color_2} />
                <View style={style.hrLine}>

                </View>
              </TouchableOpacity>
            ))}

            {/*<TouchableOpacity  onPress={changePin.action}*/}
            {/*style={style.actionContainer}>*/}
            {/*<Icon name={changePin.icon} width={20} height={20}*/}
            {/*fill={AppStyles.base_color_2}/>*/}

            {/*  */}
            {/*  <Text weight={'regular'} size={5}*/}
            {/*        style={{*/}
            {/*          color: AppStyles.base_color_3,*/}
            {/*          marginTop: 2,*/}
            {/*        }}>{elm.title}</Text>*/}
            {/*  <Text weight={'regular'} size={5}*/}
            {/*        style={{*/}
            {/*          color: AppStyles.base_color_1,*/}
            {/*          marginTop: 2,*/}
            {/*        }}>{elm.summary}</Text>*/}
            {/*  <View style={style.hrLine}>*/}

            {/*  </View>*/}
            {/*</TouchableOpacity>*/}
          </View>

        ))}

      </Card>

    </View>


  );
};



