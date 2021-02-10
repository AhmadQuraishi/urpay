// @flow
import * as React from "react";
import { Text, StyleSheet, View, ScrollView, Animated, TouchableOpacity, Dimensions } from "react-native";
import { useTranslation } from "react-i18next";
import { AppHeader } from "../../components/AppHeader";
import {  Cards_CreditCard } from "../../components/Cards.CreditCard";
import { Card_Header } from "../../components/Card.Header";

import { AddCardButton } from "../../components/AddCardButton";
import style from "./style";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { Util } from "../../util";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import PageContainer from "../../components/PageContainer";
import { ActivityIndicator } from "../../components/ActivityIndicator";
import { AppStyles } from "../../App.style";

type Props = {};

export const Cards = (props: Props) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [data, setData] = React.useState(null);


  React.useEffect(() => {
    callAPIDetails(props.index)
  }, []);


  const callAPIDetails = async (index) => {
    try {

      const response = await API.API_Calls.Cards.getCardsDetails(
        { cardId:index,
          consumerId: reduxState.UserDetails.consumerId },
      );
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
      } else {

        const newData = Util.Functions.SortSectionListOnTitle(pageNumber === 0 ? [] : data, response.body.cardDetailsList);
        setCardDetails(newData);
        startAnimation(newData.length);
      }
    } catch (e) {
      if (e?.errorCode === "E430063") {
        if (data === null) {
          setData([]);
        }
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
      }
    }
  };

  const startAnimation = (lengthOfAnimation: number) => {
    const transformArray = [];
    const opacityArray = [];
    const transformArray2 = [];
    const opacityArray2 = [];
    const xSize = 0;
    let ySize = 100;
    for (let x = 0; x < lengthOfAnimation; x++) {
      transformArray.push(new Animated.ValueXY({ x: 0, y: 0 }));
      opacityArray.push(new Animated.Value(0));
    }
    for (let x = 0; x < lengthOfAnimation; x++) {
      transformArray2.push(
        Animated.spring(transformArray[x], {
          toValue: { x: xSize, y: ySize },
          // duration: 1500,
          useNativeDriver: true,
        }));
      opacityArray2.push(
        Animated.spring(opacityArray[x], {
          toValue: 1,
          // duration: 1000,
          useNativeDriver: true,
        }));
      ySize = ySize + 175;
    }
    setAnimationListTransform(transformArray);
    setAnimationListOpacity(opacityArray);
    Animated.parallel(transformArray2).start();
    Animated.parallel(opacityArray2).start();
  };


  const goBack = () => {
    props.navigation.reset({ index: 0, routes: [{ name: "Dashboard" }] });
  };

  const moveCard = (index) => {
    callAPIDetails(index)
    setHeightHead(200)
    const transformArray = [];
    const opacityArray = [];
    console.log(index);
    for (let x = 0; x < data.length; x++) {

      transformArray.push(Animated.spring(animationListTransform[index], {
        toValue: { x: 0, y: 0 },
        // duration: 1500,
        useNativeDriver: true,
      }));
      if (x !== index)
        opacityArray.push(Animated.spring(animationListOpacity[x], {
          toValue: 0,
          // duration: 1000,
          useNativeDriver: true,
        }));
      Animated.parallel(transformArray).start();
      Animated.parallel(opacityArray).start();

    }
    scrollRef.current?.scrollTo({
      y: 0,
      animated: true,
    });
    setDisabled(true);
    console.log("________________________________________");
    console.log(data[1].cardDetails.firstName);
    console.log("________________________________________");
  };


  return ( <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>

    </View>
  );
};



