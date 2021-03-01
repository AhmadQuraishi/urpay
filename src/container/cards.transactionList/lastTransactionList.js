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
import { AppStyles } from "../../App.style";
import { useTranslation } from "react-i18next";
import { ActivityIndicator } from "../../components/ActivityIndicator";
import { EmptyView } from "../../components/ListView/emptyView";
import { PrivateRoutes } from "../../routes/RoutesList";

type Props = {
  cardDetails?: string,
  modalRef?: string,
  cardId: string

};

//export const TapAndPay = React.createContext(null);
export const LastTransactionList = (props) => {
  const [data, setData] = React.useState(null);
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const [txnList, setTxnList] = React.useState(null);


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
      console.log(response);
      if (response.withError !== true) {
        for (let x = 0; x < response.body.CreditCardTransactionList.length; x++) {
          const dataToMerge = response.body.CreditCardTransactionList[x].CreditTransactionDetails;
          data?.push(...dataToMerge);
        }
        if (data?.length === 0) {
          props.modalRef.current.close();
        } else {
          setTxnList(data);

        }
      }
      // if (response.withError === true) {
      //   dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
      // } else {
      //
      //   setTxnList(response.body);
      // }
    } catch (e) {
      if (e?.errorCode === "E430063") {
        if (data === null) {
          setTxnList([]);
        }
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
      }
    }
  };

  const seeAllAction = React.useCallback(() => {
    // navigation.push(PrivateRoutes.DASHBOARD.TRANSACTIONS_LIST);
  }, []);
  const onTxnPressed = React.useCallback((id) => {
    // props.modalRef.current.returnToInitial();
    // navigation.push(PrivateRoutes.DASHBOARD.TRANSACTION_DETAILS, {txnId: id});
  }, []);
  return (
    <SliderModal_Expandable ref={props.modalRef} showingHeight={160} totalHeight={400} blurBG={10} bgColor={"#fff"}
                            bgOpacity={1}>
      {/*<Text size={5} style={{ textAlign: "center", marginTop: -5, color: AppStyles.base_color_6 }}>*/}
      {/*  {t("cards.lastTransactions")}*/}
      {/*</Text>*/}
      {/*{*/}
      {/*  txnList === null ?*/}
      {/*    <ActivityIndicator style={{ marginTop: 20 }} /> :*/}
      {/*    <ScrollView scrollEnabled={false}*/}
      {/*                contentContainerStyle={{*/}
      {/*                  padding: AppStyles.page_padding,*/}
      {/*                  backgroundColor: "transparent",*/}
      {/*                }}>*/}
      {/*      {*/}
      {/*        txnList && txnList.length ?*/}
      {/*          <View>*/}
      {/*            {*/}
      {/*              txnList.map((x, index) => {*/}
      {/*                const data = Util.Functions.GetTransactionListData(x);*/}
      {/*                return (*/}
      {/*                  <ListView_FlatListItemTransactional key={`${data.ItemId}_${index}`}*/}
      {/*                                                      id={data.ItemId}*/}
      {/*                                                      iconType={data.logoType}*/}
      {/*                                                      leftIcon={data.icon?.icon}*/}
      {/*                                                      iconSettings={{*/}
      {/*                                                        bg: data.icon?.bg,*/}
      {/*                                                        iconColor: data.icon?.color,*/}
      {/*                                                      }}*/}
      {/*                                                      onPress={onTxnPressed}*/}
      {/*                                                      transactionType={data.type}*/}
      {/*                                                      secRow={{*/}
      {/*                                                        leftValue: data.subTitle,*/}
      {/*                                                        rightValue: data.dateTime,*/}
      {/*                                                      }}*/}
      {/*                                                      firstRow={{*/}
      {/*                                                        leftValue: data.title,*/}
      {/*                                                        rightValue: {*/}
      {/*                                                          val: data.amount,*/}
      {/*                                                          currency: data.currency,*/}
      {/*                                                        },*/}
      {/*                                                      }} />*/}
      {/*                );*/}

      {/*              })*/}
      {/*            }*/}
      {/*            <TouchableOpacity onPress={seeAllAction}*/}
      {/*                              hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}>*/}
      {/*              <Text size={5}*/}
      {/*                    style={{ textAlign: "center", color: AppStyles.primary_color_2 }}>*/}
      {/*                {t("dashboard.seeAll")}*/}
      {/*              </Text>*/}
      {/*            </TouchableOpacity>*/}
      {/*          </View>*/}
      {/*          : <EmptyView />*/}
      {/*      }*/}
      {/*    </ScrollView>*/}

      {/*}*/}
    </SliderModal_Expandable>
  );
};



