//@flow
import style from "./style";
import { Text, View } from "react-native";
import * as React from "react";
import { useTranslation } from "react-i18next";

type Props = {
  cardDetails: { earned: number, renewedOn: string },

};


export const CardDetails = (props) => {
  const { t } = useTranslation();
  const [renewOn, setRenewOn] = React.useState("");

//   React.useEffect(() => {
//     date(props.cardDetails.renewedOn)
// }, []);
//
//
//
//
//   const date=(date)=>{
//     let a=new Date(date)
//     console.log(a)
//     console.log("_______________________________")
//     setRenewOn(a)
//   }

  return (
    <View style={style.rowContainer}>
      {/*<View style={style.columnOne}>*/}
      {/*  <Text style={style.title}>{t("general.cashBackEarned")}</Text>*/}
      {/*  <Text style={style.title2}>{props.cardDetails.earned}</Text>*/}
      {/*</View>*/}
      {/*<View style={style.columnLine}></View>*/}
      <View style={style.columnTwo}>
        <Text style={style.title}>{t("general.renewsOn")}</Text>
        {console.log("________________JJJJJ______")}
        <Text style={style.title2}>{new Date(props.cardDetails.renewedOn).toString().slice(4, 16)}</Text>
      </View>
    </View>
  );
};
