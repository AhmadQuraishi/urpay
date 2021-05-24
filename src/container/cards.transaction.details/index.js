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
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';

type Props = null | {
    cardId: string,
    txnData: string

};
export const Cards_Transaction_Details = (props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const [data, setData] = React.useState<Props>(null);
    const [txnData, setTxnData] = React.useState(null);

    React.useEffect(() => {
console.log("Here we are in the cards transactions")
        callAPI();

    }, []);

    const callAPI = async () => {
        // try {
        //   // const data=[]
        //   const response = await API.API_Calls.Cards.creditCardTransactionsInquiry(
        //     {
        //       cardId: props.route.params.cardId,
        //       pageSize: 1,
        //       pageNumber: 1,
        //       itemId: props.route.params.txnId,
        //     },
        //   );
        //   console.log("_______________nse");
        //   console.log(response);
        //   console.log("_______________nse");
        //
        //
        //   if (response.withError === true) {
        //     dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
        //   } else {
        //     console.log(response.body)
        //     setTxnData(response.body);
        //   }
        // } catch (e) {
        //   console.log("IN THE CATCH");
        //   if (e?.errorCode === "E430063") {
        //     if (data === null) {
        //       setTxnData(null);
        //     }
        //   } else {
        //     dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
        //   }
        // }


        // dispatch(SetIsTabsShowing(false));
        getTxnDetails();
        // return (() => {
        dispatch(SetIsTabsShowing(true));
        // });
    };

    const getTxnDetails = async () => {
        //setData(props.route.params.data)
        let actionList = [];

        let dat = props.route.params.data;
        if (dat.tLogID === null || dat.tLogID === 0) {
            actionList = ['SHARE'];
        } else {
            actionList = ['SHARE', 'DISPUTE'];
        }
        let finalData = {
            id: dat.itemId,
            topContainer: [{key1: 'Merchant', value1: dat.title, key2: 'Type', value2: dat.type},
                {key1: 'Reference', value1: dat.refCode, key2: 'Date', value2: dat.dateTime},
                {
                    key1: 'Amount in' + ' ' + dat.currency,
                    value1: dat.amount,
                    key2: 'Card number',
                    value2: dat.cardNum.replace('_', '***').substring(6),
                }],
            bottomContainer: [{key1: ' ', value1: ' ', key2: ' ', value2: ' '}],
            actionsList: actionList,
        };
        setData(finalData);


    };

    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const share = () => {
        Util.Functions.Share('TXN Details');
    };


    const dispute = () => {
        // dispatch(SetComingSoon(true));
        // return;
        // props.navigation.navigate(PrivateRoutes.CARDS.CARD_DISPUTE,
        //     {Vpan:props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,
        //       amountNotEdited: props.route.params.data.amountNotEdited,
        //       currency: props.route.params.data.currencyCode,
        //       currencyCode:props.route.params.data.currency,
        //       accountNumber:props.route.params.data.accountNumber,
        //       tLogID: props.route.params.data.tLogID,
        //       data: props.route.params.data, cardDetails: props.route.params.cardDetails });
        props.navigation.navigate(PrivateRoutes.CARDS.CARD_DISPUTE,
            {
                cardDetails: props.route.params.cardDetails
                , vpan: props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,
                tLogID: props.route.params.data.tLogID,
                amountNotEdited: props.route.params.data.amountNotEdited,
                currency: props.route.params.data.currency,
                currencyCode: props.route.params.currencyCode,
                accountNumber: props.route.params.data.accountNumber,


            });
    };

    const actionsList = () => {


        if (data === null) {
            return [];
        }
        return data.actionsList.map(action => {
            switch (action) {
                case Util.Constants.ACTIONS_LIST.SHARE:
                    return ({
                        label: t('general.share'),
                        icon: 'Share',
                        action: share,
                    });
                case Util.Constants.ACTIONS_LIST.DISPUTE:
                    return ({
                        label: t('cards.dispute'),
                        icon: 'SplitBill',
                        action: dispute,
                    });
                default:
                    return ({
                        label: t('general.share'),
                        icon: 'Share',
                        action: share,
                    });

            }
        });
    };

    return (
        <Pages_TransactionalDetails pageTitle={t('transactions.txnDetails')} onGoBack={goBack}
                                    topContainerRowsData={data?.topContainer}
                                    actionsList={actionsList()}
                                    bottomContainerRowsData={data?.bottomContainer}/>
    );
};
