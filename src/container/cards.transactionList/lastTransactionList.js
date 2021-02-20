// @flow
import * as React from "react";
import { Text, StyleSheet, View, ScrollView, Animated, TouchableOpacity, Dimensions } from "react-native";
import { SliderModal_Expandable } from "../../components/SliderModal.Expandable";
import style from "./style";
import Icon from "../../components/Icons";
import { ListView_FlatListItemTransactional } from "../../components/listView.FlatListItemTransactional";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { Util } from "../../util";
import { useDispatch } from "react-redux";

type Props = {
  cardDetails?: string,
  modalRef?: string,
  cardId: string

};

//export const TapAndPay = React.createContext(null);
export const LastTransactionList = (props) => {
  const [data, setData] = React.useState(null);
  const dispatch = useDispatch();

  React.useEffect(() => {
    callAPI(props.cardId);
  }, []);

  const callAPI = async (cardId, pageSize = 5, pageNumber = 1) => {
    try {
      const response = await API.API_Calls.Cards.creditCardTransactionsInquiry(
        {
          cardId: cardId,
          pageSize: pageSize,
          pageNumber: pageNumber,
        },
      );
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
      } else {
        setData(response.body);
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


  return (
    <SliderModal_Expandable ref={props.modalRef} showingHeight={160} totalHeight={150} blurBG={10} bgColor={"#fff"}
                            bgOpacity={1}>
      <View style={style.lastTransactionHeader}><Text>Last Transaction</Text><Text>See All</Text></View>
      {/*<View style={style._________________________}>*/}
      {/*  <View style={style.transactionsDetailsCompany}>*/}
      {/*    <Icon name={"RightArrow"} width={20} height={20} />*/}
      {/*    <View>*/}
      {/*      <Text style={style.storeName}>{"Apple Store"}</Text>*/}
      {/*      <Text style={style.storeName}>{"Apple"}</Text>*/}
      {/*    </View>*/}
      {/*  </View>*/}
      {/*  <View>*/}
      {/*    <Text style={style.currencyStyle}>{"33.45"}</Text>*/}
      {/*    <Text style={style.currencyStyle}>{"22/4/2020"}</Text>*/}
      {/*  </View>*/}
      {/*</View>*/}
      {/*<ListView_FlatListItemTransactional key={`${data.id}_${index}`}*/}
      {/*                                    id={data.id}*/}
      {/*                                    iconType={data.logoType}*/}
      {/*                                    leftIcon={data.icon?.icon}*/}
      {/*                                    iconSettings={{*/}
      {/*                                      bg: data.icon?.bg,*/}
      {/*                                      iconColor: data.icon?.color,*/}
      {/*                                    }}*/}
      {/*                                    onPress={callAPI}*/}
      {/*                                    transactionType={data.type}*/}
      {/*                                    secRow={{*/}
      {/*                                      leftValue: data.subTitle,*/}
      {/*                                      rightValue: data.dateTime,*/}
      {/*                                    }}*/}
      {/*                                    firstRow={{*/}
      {/*                                      leftValue: data.title,*/}
      {/*                                      rightValue: {*/}
      {/*                                        val: data.amount,*/}
      {/*                                        currency: data.currency,*/}
      {/*                                      },*/}
      {/*                                    }}/>*/}
    </SliderModal_Expandable>
  );
};



