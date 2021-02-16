import style from "./style";
import { Text, View } from "react-native";
import * as React from "react";

type Props = {
  cardDetails: { earned: number, renewedOn: string },
};


export const CardDetails = (props) => {
  return (
    <View style={style.rowContainer}>
      <View style={style.columnOne}>
        <Text style={style.title}>CashBack Earned</Text>
        <Text style={style.title2}>{props.cardDetailsProp.earned}</Text>
      </View>
      <View style={style.columnLine}></View>
      <View style={style.columnTwo}>
        <Text style={style.title}>Renews On</Text>
        <Text style={style.title2}>{props.cardDetailsProp.renewedOn}</Text>
      </View>
    </View>
  );
};
