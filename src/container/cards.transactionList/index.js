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
import i18n from "../../i18next/i18n";
import { useNavigation } from "@react-navigation/core";
import SetComingSoon from "../../redux/redux.actions/setShowComingSoon";

type Props = {
  cardDetails?: string,
  modalRef?: string,
  cardId: string

};

//export const TapAndPay = React.createContext(null);
export const LastTransactionList = (props) => {
 //const [data, setData] = React.useState(null);
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const [txnList, setTxnList] = React.useState(null);
  const navigation = useNavigation();


  React.useEffect(() => {
    callAPI(props.cardId);
  }, []);

  const callAPI = async (cardId, pageSize = 5, pageNumber = 1) => {
    try {
      // const data=[]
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

        setTxnList(response.body);
      }
    } catch (e) {
      console.log("IN THE CATCH");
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
    // dispatch(SetComingSoon(true));
    // return;
    navigation.push(PrivateRoutes.CARDS.TRANSACTIONS, { cardDetails: props.cardDetails, cardId: props.cardId });
  }, []);
  const onTxnPressed = (data) => {
    // dispatch(SetComingSoon(true));
    // return;
    props.modalRef.current.returnToInitial();
    navigation.push(PrivateRoutes.CARDS.TRANSACTION_DETAILS, {
      txnId: data.itemId,
      cardDetails: props.cardDetails,
      cardId: props.cardId,
      data: data,
    });
  };
  return (
    <SliderModal_Expandable ref={props.modalRef} showingHeight={160} totalHeight={400} blurBG={10} bgColor={"#fff"}
                            bgOpacity={1}>
      <Text size={5} style={{ textAlign: "center", marginTop: -5, color: AppStyles.base_color_6 }}>
        {t("cards.lastTransactions")}
      </Text>
      {
        txnList === null ?
          <ActivityIndicator style={{ marginTop: 20 }} /> :
          <ScrollView scrollEnabled={false}
                      contentContainerStyle={{
                        padding: AppStyles.page_padding,
                        backgroundColor: "transparent",
                      }}>
            {/*{ console.log("txnList")}*/}
            {/*{ console.log(txnList)}*/}
            {
              txnList.CreditCardTransactionList.length ?
                <View>
                  {console.log(txnList)}
                  {

                    txnList.CreditCardTransactionList.map((x, index) => {
                      {
                        console.log(x.CreditTransactionDetails);
                        console.log("x.CreditTransactionDetails.ItemCategory.CategoryCode");
                        console.log(x.CreditTransactionDetails);
                      }
                      const title = i18n.language === "en" ? x.CreditTransactionDetails.CardAcceptorName : x.CreditTransactionDetails.CardAcceptorName;
                      const data = {
                        ItemId: x.CreditTransactionDetails.ItemId,
                        logoType: "text",
                        icon: {
                          icon: "null",
                          bg: Util.Functions.GetNameBgColor(x.CreditTransactionDetails.CardAcceptorLocation + " "),
                          color: AppStyles.base_color_10,
                        },
                        type: Util.Functions.CreditCardTransactionType(x.CreditTransactionDetails.ItemCategory.CategoryCode),
                        subTitle: x.CreditTransactionDetails.Description,
                        dateTime: new Date(x.CreditTransactionDetails.TransactionDate).toDateString(),
                        title: x.AdditionalTransactionDetails.CardAcceptorName,
                        amount: Util.Functions.MoneyFormat(x.CreditTransactionDetails.TransactionAmount.Amount),
                        amountNotEdited: x.CreditTransactionDetails.TransactionAmount.Amount,
                        currency: x.CreditTransactionDetails.TransactionAmount.Currency.AlphaCode,
                        currencyCode: x.CreditTransactionDetails.TransactionAmount.Currency.CurrCode,
                        refCode: x.CreditTransactionDetails.ReferenceCode,
                        cardNum: x.CreditTransactionDetails.ResponseCardIdentifier.MaskedPan,
                        cardDetails: props.cardDetails,
                        accountNumber: x.CreditTransactionDetails.AccountNumber,
                        vPan: x.CreditTransactionDetails.ResponseCardIdentifier.VPan,
                        tLogID: x.CreditTransactionDetails.TlogId,


                      };
                      return (
                        <ListView_FlatListItemTransactional key={`${data.ItemId}_${index}`}
                                                            id={data.ItemId}
                                                            iconType={data.logoType}
                                                            leftIcon={data.icon?.icon}
                                                            iconSettings={{
                                                              bg: data.icon?.bg,
                                                              iconColor: data.icon?.color,
                                                            }}
                                                            onPress={() => onTxnPressed(data)}
                                                            transactionType={data.type}
                                                            secRow={{
                                                              leftValue: data.subTitle,
                                                              rightValue: data.dateTime,
                                                            }}
                                                            firstRow={{
                                                              leftValue: data.title,
                                                              rightValue: {
                                                                val: data.amount,
                                                                currency: data.currency,
                                                              },
                                                            }} />
                      );

                    })
                  }
                  <TouchableOpacity onPress={seeAllAction}
                                    hitSlop={{ top: 5, bottom: 5, left: 5, right: 5 }}>
                    <Text size={5}
                          style={{ textAlign: "center", color: AppStyles.primary_color_2 }}>
                      {t("dashboard.seeAll")}
                    </Text>
                  </TouchableOpacity>
                </View>
                : <EmptyView />
            }
          </ScrollView>

      }
    </SliderModal_Expandable>
  );
};



