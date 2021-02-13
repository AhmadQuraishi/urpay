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

type Props = null | {
    id: string,
    topContainer: { key1: string, value1: string, key2: string, value2: string }[],
    bottomContainer: { key1: string, value1: string, key2: string, value2: string }[],
    actionsList: string[],
};
export const TransactionDetails = (props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const [data, setData] = React.useState<Props>(null);

    React.useEffect(() => {
        dispatch(SetIsTabsShowing(false));
        const params = props.route.params;
        getTxnDetails(params.txnId);
        return(()=>{
            dispatch(SetIsTabsShowing(true));
        })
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
                console.log('RESPS: ');
                const mapping = Util.Functions.GetTransactionDetailsData(response.body);
                console.log('Mapping:', mapping);
                setData(mapping);
            }
        } catch (e) {
            // setData({});
            console.log(e);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }
    };

    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const share = () => {
        Util.Functions.Share('TXN Details');
    };

    const split = () => {
        props.navigation.navigate(PrivateRoutes.DASHBOARD.SPLIT_BILL, {id: data.id});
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
                case Util.Constants.ACTIONS_LIST.SPLIT:
                    return ({
                        label: t('general.split'),
                        icon: 'SplitBill',
                        action: split,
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
