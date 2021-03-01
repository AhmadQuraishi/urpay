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
  const cardStatus = (cardStatusCode) => {
    let l;
    console.log(Util.Constants.CARDS_STATUS);
    const label = Util.Constants.CARDS_STATUS.forEach((elm) => {
      if (elm.value === cardStatusCode)
        l = elm.label;
      // if(elm.value==="NORMAL")
      //   l=props.cardInfo


      // l=elm.label

    });

    // if(l===)


    return (<View style={{ marginHorizontal: "12.5%", marginVertical: 10 }}><Text>{l}</Text></View>);
    // switch(cardStatusCode) {
    //   case x:
    //     // code block
    //     break;
    //   case y:
    //     // code block
    //     break;
    //   default:
    //   // code block
    // }
  };

  return (


    <View style={style.pocketContainer}>
      <View style={style.cardStatus}>
        {console.log("__________________________")}
        {cardStatus(props.cardInfo.cardDetails.cardStatus)}
        {console.log(props.cardInfo)}
        {console.log("__________________________")}
        {console.log(props.cardInfo)}
        {/*{cardStatus === "pending"?<Text>{"Pending Activation"}</Text>:<Text>{props.availableBalance}</Text>}*/}
      </View>
      <View style={style.cardType}>
        {/*<Text>{props.cardType}</Text>*/}
      </View>
    </View>


  );
};
