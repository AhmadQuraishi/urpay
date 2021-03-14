// @flow
import * as React from "react";
import { View } from "react-native";
import style from "./style";
import API from "../../api";
import { AppHeader } from "../../components/AppHeader";
import { useTranslation } from "react-i18next";
import Text from "../../components/Text";
import { AppStyles } from "../../App.style";
import { Pages_TransactionalDetails } from "../../components/Pages.TransactionalDetails";
import { useDispatch, useSelector } from "react-redux";
import { SetToast } from "../../redux/redux.actions/setToast";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { Util } from "../../util";
import { ActivityIndicator } from "../../components/ActivityIndicator";
import { PrivateRoutes } from "../../routes/RoutesList";
import { SetIsTabsShowing } from "../../redux/redux.actions/setIsMenuShow";

type Props = null | {
  txnData: [{}]
};
export const Cards_Transaction_Details = (props) => {
  const reduxState: ReducerTypes = useSelector(state => state);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [data, setData] = React.useState<Props>(null);


  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    getTxnDetails();
    return (() => {
      dispatch(SetIsTabsShowing(true));
    });
  }, []);

  const getTxnDetails = async () => {
    //setData(props.route.params.data)
    {
      console.log("_________props.route.params.txnData_________");
    }
    {
      console.log(props.route.params.txnData);
    }
    {
      console.log("_________props.route.params.txnData_________");
    }
    let dat = props.route.params.txnData;
    let finalData = {
      id: dat.itemId,
      topContainer: [{ key1: "Merchant", value1: dat.title, key2: "Type", value2: dat.type },
        { key1: "Reference", value1: dat.refCode, key2: "Date", value2: dat.date },
        { key1: "Amount", value1: dat.amount, key2: "Card number", value2: dat.cardNum }],
      bottomContainer: [{}],
      actionsList: ["SHARE", "DISPUTE"],
    };
    setData(finalData);
    // try {
    //   const response = await API.API_Calls.Transfers.transactionDetails({
    //     trxRefNum: id,
    //     walletNumber: reduxState.UserDetails.wallets[0].id,
    //   });
    //   if (response.withError === true) {
    //     dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
    //   } else {
    //     const mapping = Util.Functions.GetTransactionDetailsData(response.body);
    //     console.log("here i you maping ",mapping);
    //     setData(mapping);
    //   }
    // } catch (e) {
    //   // setData({});
    //   console.log(e);
    //   dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    // }
  };

  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  const share = () => {
    Util.Functions.Share("TXN Details");
  };


  const dispute = () => {
    props.navigation.navigate(PrivateRoutes.CARDS.CARD_DISPUTE,
      { ItemId: props.route.params.txnData.id, cardDetails: props.route.params.cardDetails });
  };

  const actionsList = () => {


    if (data === null) {
      return [];
    }
    return data.actionsList.map(action => {
      switch (action) {
        case Util.Constants.ACTIONS_LIST.SHARE:
          return ({
            label: t("general.share"),
            icon: "Share",
            action: share,
          });
        case Util.Constants.ACTIONS_LIST.DISPUTE:
          return ({
            label: t("cards.dispute"),
            icon: "SplitBill",
            action: dispute,
          });
        default:
          return ({
            label: t("general.share"),
            icon: "Share",
            action: share,
          });

      }
    });
  };

  return (
    <Pages_TransactionalDetails pageTitle={t("transactions.txnDetails")} onGoBack={goBack}
                                topContainerRowsData={data?.topContainer}
                                actionsList={actionsList()}
                                bottomContainerRowsData={data?.bottomContainer} />
  );
};
