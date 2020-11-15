// @flow
import * as React from 'react';
import {View} from 'react-native';
import {Cards_DashboardActionCard} from "../../components/Cards.DashboardActionCard";
import {AppStyles} from "../../App.style";


type Props = {};
export const Dashboard_ActionCards = (props: Props) => {
    return (
        <>
            <Cards_DashboardActionCard icon={'SendMoney'} label={'Send Money'}/>
            <Cards_DashboardActionCard icon={'RequestMoney'} label={'Request Money'}/>
            <Cards_DashboardActionCard icon={'BillPayment'} label={'Bill Payments'}/>
            <Cards_DashboardActionCard icon={'MarketPlace'} label={'Market Place'}/>
            <Cards_DashboardActionCard icon={'Cards'} label={'Cards'}/>
            <Cards_DashboardActionCard icon={'GovPayments'} label={'Government Payments'}/>
        </>
    );
};
