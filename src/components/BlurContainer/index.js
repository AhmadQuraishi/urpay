// @flow
import * as React from "react";
import { View } from "react-native";
import { BlurView } from "@react-native-community/blur";
import { Platform } from "react-native";

type Props = {
  style: any,
  type: "light" | "dark",
  blurAmount: number,
  withBlure: boolean

};
export const BlurContainer = (props: Props) => {
  if (Platform.OS === "android" && props.withBlure !== true) {
    return (
      <View style={[props.style, { background: "transparent" }]}>
        {props.children}
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <BlurView
        style={props.style}
        blurType={props.type}
        blurAmount={props.blurAmount}
        reducedTransparencyFallbackColor={"white"}
      />
      {props.children}
    </View>
  );
};
BlurContainer.defaultProps = {
  blurAmount: 10,
  type: "light",
};
