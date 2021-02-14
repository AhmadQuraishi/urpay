// @flow
import * as React from 'react';
import {View} from 'react-native';
import API from '../../api';
import PageContainer from '../../components/PageContainer';
import {Pages_TransactionalDetails} from '../../components/Pages.TransactionalDetails';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';

type Props = {
    routes: {
        params: {
            id: string
        }
    }
};
export const Requests_RequestDetails = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const [txnDetails, setTxnDetails] = React.useState(null);

    React.useEffect(() => {
        getRequestDetails();
    }, []);

    const getRequestDetails = async () => {
        const {id} = props.routes.params;
        try {
            const response = await API.API_Calls.MoneyRequest.moneyRequestDetailsInquiry({moneyRequestId: id});
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            }
            setTxnDetails(resposne.body);
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(response.errorCode, e), 'danger'));
        }
    };

    const topSection = () => {
        return ([
            {key1: 'Type', value1: txnReqType, key2: 'Category', value2: txnType},
            {
                key1: 'Reference Number',
                value1: txnData.transactionReferenceId,
                key2: 'Date',
                value2: dateTimeFormat,
            },
            {
                key1: receiverSenderLabel,
                value1: txnData.counterpartPartyNameEn,
                key2: `Amount in ${txnData.amount.currency}`,
                value2: `${isExpense ? '-' : ''}${this.MoneyFormat(txnData.amount.value)}`,
            },
        ]);
    };
    const bottomSection = () => {

    };
    return (
        <Pages_TransactionalDetails pageTitle={'Request Details'} topContainerRowsData={[]}/>
    );
};
