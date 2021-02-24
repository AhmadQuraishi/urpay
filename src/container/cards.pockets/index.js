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


type Props = {
  cardStatus: string,
  availableBalance: string,
  cardType: string,
};

export const Cards_Pockets = (props: Props) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  // const cardDetailsContext = React.useContext(CardDetailsContext);
  const [data, setData] = React.useState(null);
  const reduxState: ReducerTypes = useSelector(state => state);

  // React.useEffect(() => {
  //
  //   callAPI(props.cardInfo.cardNumber);
  // }, []);


  const callAPI = async (cardId) => {

  };


  return (


    <View style={style.pocketContainer}>
      <View style={style.cardStatus}>
        {/*{cardStatus === "pending"?<Text>{"Pending Activation"}</Text>:<Text>{props.availableBalance}</Text>}*/}
      </View>
      <View style={style.cardType}>
        <Text>{props.cardType}</Text>
      </View>
    </View>


  );
};
