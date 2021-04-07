// @flow
import * as React from "react";
import { View, Image, Text } from "react-native";
// import Text from "../Text";
import { useTranslation } from "react-i18next";
//import Icon from "../../components/Icons";
import { Util } from "../../util";

type Props = {};
export const Cards_Empty = (props: Props) => {
  const { t } = useTranslation();
  const { height, width } = Util.Functions.GetDeviceDimensions();
  return (
    <View style={{ width: "100%", height: "100%", alignItems: "center", justifyContent: "center" }}>

      <Image
        style={{ width: width * 0.8, height: width * 0.8 }}
        source={require("../../assets/img/91-No-cards.png")}
      />
      <Text size={7} style={{ textAlign: "center" }}>{t("cards.messages.13")}</Text>
    </View>
  );
};
