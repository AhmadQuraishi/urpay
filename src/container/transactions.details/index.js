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

type Props = {
    topContainerData: { key: string, value: string }[],
    actionsList: { label: string, icon: string, action: ()=>void }[],
    bottomContainerData: { key: string, value: string }[]
};
export const TransactionDetails = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const [data, setData] = React.useState(null);

    React.useEffect(() => {
        const params = props.route.params;
        getTxnDetails(params.txnId);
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
                console.log("Mapping:", mapping);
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
    const topContainer = [
        {key1: 'Type', value1: 'Remittance to account', key2: 'Status', value2: 'Completed'},
        {key1: 'Type', value1: 'Remittance to account', key2: 'Status', value2: 'Completed'},
        {key1: 'Type', value1: 'Remittance to account', key2: 'Amount in SAR', value2: '10,000.00'},
    ];
    const bottomContainer = [
        {key1: 'Type', value1: 'Remittance to account', key2: '', value2: ''},
        {key1: 'Type', value1: 'Remittance to account', key2: 'Status', value2: 'Completed'},
        {key1: 'Type', value1: 'Remittance to account', key2: 'Amount in SAR', value2: '10,000.00'},
    ];

    const action = () => {

    };

    if(data === null){
        return <ActivityIndicator/>
    }
    return (
        <Pages_TransactionalDetails pageTitle={t('transactions.txnDetails')} onGoBack={goBack}
                                    topContainerRowsData={data.topContainer}
                                    actionsList={[
                                        {label: 'Refund', icon: 'Profile', action: action},
                                        {label: 'Refund', icon: 'Profile', action: action},
                                    ]}
                                    bottomContainerRowsData={bottomContainer}/>
    );
};
