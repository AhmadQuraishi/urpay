// @flow
import * as React from "react";
import { Text, StyleSheet, View, ScrollView, Animated, TouchableOpacity, Dimensions } from "react-native";

import { SliderModal_Expandable } from "../../components/SliderModal.Expandable";
import style from "./style";
import Icon from "../../components/Icons";

type Props = {};

//export const TapAndPay = React.createContext(null);
export const LastTransactionList = (props) => {


  return (
    <SliderModal_Expandable ref={props.modalRef} showingHeight={160} totalHeight={150} blurBG={10} bgColor={"#fff"}
                            bgOpacity={1}>
      <View style={style.lastTransactionHeader}><Text>Last Transaction</Text><Text>See All</Text></View>
      <View style={style.lastTransactionHeader}>
        <View style={style.transactionsDetailsCompany}>
          <Icon name={"RightArrow"} width={20} height={20} />
          <View>
            <Text style={style.storeName}>{"Apple Store"}</Text>
            <Text style={style.storeName}>{"Apple"}</Text>
          </View>
        </View>
        <View>
          <Text style={style.currencyStyle}>{"33.45"}</Text>
          <Text style={style.currencyStyle}>{"22/4/2020"}</Text>
        </View>
      </View>
    </SliderModal_Expandable>
  );
};



