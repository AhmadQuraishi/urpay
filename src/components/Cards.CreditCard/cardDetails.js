import style from "./style";
import { Text, View } from "react-native";
import * as React from "react";
import { useTranslation } from "react-i18next";

type Props = {
  cardDetails: { earned: number, renewedOn: string },

};


export const CardDetails = (props) => {
  const { t } = useTranslation();

  return (
    <View style={style.rowContainer}>
      <View style={style.columnOne}>
        <Text style={style.title}>{t("general.cashBackEarned")}</Text>
        <Text style={style.title2}>{props.cardDetails.earned}</Text>
      </View>
      <View style={style.columnLine}></View>
      <View style={style.columnTwo}>
        <Text style={style.title}>{t("general.renewsOn")}</Text>
        <Text style={style.title2}>{props.cardDetails.renewedOn}</Text>
      </View>
    </View>
  );
};
