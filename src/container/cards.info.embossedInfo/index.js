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
import { SliderModal_Expandable } from "../../components/SliderModal.Expandable";
import PageContainer from "../../components/PageContainer";
import { PrivateRoutes } from "../../routes/RoutesList";
import SetComingSoon from "../../redux/redux.actions/setShowComingSoon";

type Props = {
  vPan: string,
  cardDetails: {}
};

export const Cards_Info_EmossedInfo = (props: Props) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const cardDetailsContext = React.useContext(CardDetailsContext);
  const [data, setData] = React.useState(null);
  const reduxState: ReducerTypes = useSelector(state => state);

  React.useEffect(() => {
    console.log(cardDetailsContext.cardDetails);
  }, []);

  return (
    <>

    </>


  );
};



