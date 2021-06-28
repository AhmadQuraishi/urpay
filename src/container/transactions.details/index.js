// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style';
import API from '../../api';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {Pages_TransactionalDetails} from '../../components/Pages.TransactionalDetails';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {Util} from '../../util';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {PrivateRoutes} from '../../routes/RoutesList';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';

type States = null | {
  id: string,
  topContainer: {key1: string, value1: string, key2: string, value2: string}[],
  bottomContainer: {
    key1: string,
    value1: string,
    key2: string,
    value2: string,
  }[],
  actionsList: string[],
};
type Props = {
  route: {
    params: {
      txnId: string,
    },
  },
};
export const TransactionDetails = (props: Props) => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [data, setData] = React.useState<States>(null);
  const [data2, setData2] = React.useState(null);

  React.useEffect(() => {
    console.log('inside the transaction details');
    dispatch(SetIsTabsShowing(false));
    const params = props.route.params;
    getTxnDetails(params.txnId);
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const getTxnDetails = async (id: string) => {
    try {
      const response = await API.API_Calls.Transfers.transactionDetails({
        trxRefNum: id,
        walletNumber: reduxState.UserDetails.wallets[0].id,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        const transactionRequests = [
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ECOM,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ATM,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_ECOM_CLEARANCE,
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_CARD_POS_CLEARANCE,
        ];
        if (transactionRequests.indexOf(response.body.transactionRequestType)) {
          const claimResponse = await getClaimDetails(response.body);
          response.body.claimable = claimResponse;
        }

        let moneygramResponse;
        if (
          response.body.transactionRequestType ===
          Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM
        ) {
          moneygramResponse = await getMoneyGramDetails();
        }
        console.log('----', moneygramResponse);
        if (moneygramResponse) {
          moneygramResponse.transactionRequestType =
            response.body.transactionRequestType;
          response.body = moneygramResponse;
        }
        if (response.body.vpan) {
        }
        setData2(response.body);
        const mapping = Util.Functions.GetTransactionDetailsData(response.body);
        console.log('here i you maping ', mapping);
        setData(mapping);
      }
    } catch (e) {
      // setData({});
      console.log(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };

  const getMoneyGramDetails = async () => {
    try {
      const response = await API.API_Calls.MoneyGram.getMoneygramDetails({
        txnRefNum: props.route.params.txnId,
        walletNum: reduxState.UserDetails.wallets[0].id,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      return response.body;
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };

  const getClaimDetails = async (obj: string) => {
    console.log('___________obj_________');
    console.log(obj);
    let response = await API.API_Calls.Cards.cardClaimsInquiry({
      customerCode: reduxState.UserDetails.consumerId,
      cardId: obj.vpan,
      TlogId: obj.externalTransactionId,
    });
    console.log('_____response_______externalTransactionId');
    console.log(response);
    // if (response.body.ClaimStatus != null) {
    //   return response.body.ClaimId;
    // } else {
    //   return false;
    // }
  };

  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  const share = () => {
    console.log('XXXX: ', data.transactionType);
    switch (data.transactiontype) {
      case Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM:
        Util.Functions.Share(`
        Moneygram Transfer\n${data?.bottomContainer[2].key1} ${data?.bottomContainer[2].value1}\n
        ${data?.topContainer[1].key2}${data?.topContainer[1].value2}\n
        Transaction Reference Number: ${data?.topContainer[1].value1}\n
        ${data?.topContainer[2].key2} ${data?.topContainer[2].value2}\n
        ${data?.bottomContainer[4].key1}: ${data?.bottomContainer[4].value1}\n
        ${data?.bottomContainer[2].key3}: ${data?.bottomContainer[2].value2}\n`);
      default:
        Util.Functions.Share(`TXN TYPE: ${data.transactionType}`);
    }
  };
  const dispute = () => {
    props.navigation.navigate(PrivateRoutes.CARDS.CARD_DISPUTE, {
      vpan: data2.vpan,
      tLogID: data2.externalTransactionId,
      amountNotEdited: data2.originalAmount.value,
      currency: data2.amount.currency,
      currencyCode: data2.originalAmount.currency,
      accountNumber: reduxState.UserDetails.wallets[0].id,
      transactionType: data2.transactionRequestType,
    });
  };
  const split = () => {
    props.navigation.navigate(PrivateRoutes.DASHBOARD.SPLIT_BILL, {
      id: data.id,
    });
  };

  const mg_cancel = () => {
    props.navigation.navigate(PrivateRoutes.DASHBOARD.MONEYGRAM_CANCEL, {
      id: data.id,
    });
  };

  const mg_amend = () => {
    props.navigation.navigate(PrivateRoutes.DASHBOARD.MONEYGRAM_AMEND, {
      id: data.id,
      beneficiaryId: data2.walletTransactionInfo.beneficiaryId,
      firstName: data2.moneygramTransactionInfo.receiverFirstName,
      lastName: data2.moneygramTransactionInfo.receiverLastName,
    });
  };

  const actionsList = () => {
    console.log(data);
    console.log('data____________________');
    if (data === null) {
      return [];
    }
    return data.actionsList.map((action) => {
      switch (action) {
        case Util.Constants.ACTIONS_LIST.SHARE:
          return {
            label: t('general.share'),
            icon: 'Share',
            action: share,
          };
        case Util.Constants.ACTIONS_LIST.SPLIT:
          return {
            label: t('general.split'),
            icon: 'SplitBill',
            action: split,
          };
        case Util.Constants.ACTIONS_LIST.MONEYGRAM_CANCEL:
          return {
            label: t('general.mg_cancel'),
            icon: 'SplitBill',
            action: mg_cancel,
          };
        case Util.Constants.ACTIONS_LIST.MONEYGRAM_AMEND:
          return {
            label: 'Amend',
            icon: 'SplitBill',
            action: mg_amend,
          };
        case Util.Constants.ACTIONS_LIST.DISPUTE:
          return {
            label: t('cards.dispute'),
            icon: 'SplitBill',
            action: dispute,
          };
        default:
          return {
            label: t('general.share'),
            icon: 'Share',
            action: share,
          };
      }
    });
  };

  return (
    <Pages_TransactionalDetails
      pageTitle={t('transactions.txnDetails')}
      onGoBack={goBack}
      topContainerRowsData={data?.topContainer}
      actionsList={actionsList()}
      bottomContainerRowsData={data?.bottomContainer}
    />
  );
};
