// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {Pages_TransactionalDetails} from '../../components/Pages.TransactionalDetails';

type Props = {
    topContainerData: { key: string, value: string }[],
    actionsList: { label: string, icon: string, action: ()=>void }[],
    bottomContainerData: { key: string, value: string }[]
};
export const TransactionDetails = (props: Props) => {
    const {t} = useTranslation();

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

    return (
        <Pages_TransactionalDetails pageTitle={t('transactions.txnDetails')} onGoBack={goBack}
                                    topContainerRowsData={topContainer}
                                    actionsList={[
                                        {label: 'Refund', icon: 'Profile', action: action},
                                        {label: 'Refund', icon: 'Profile', action: action},
                                    ]}
                                    bottomContainerRowsData={bottomContainer}/>
    );
};
