// @flow
import * as React from 'react';
import {ScrollView} from 'react-native';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {Dashboard_TopSection} from './topSection';
import {Dashboard_QuickTransfers} from './quickTransfers';
import {Dashboard_MarketPlace} from './marketPlace';
import {Promotions} from '../../components/Promotions';
import {Dashboard_Promotions} from './promotions';
import {Dashboard_TransactionsList} from './transactionList';
import {Dashboard_Tier} from './tier';
import {Util} from '../../util';

type Props = {};
export const Dashboard = (props: Props): any => {
    const reduxState: ReducerTypes = useSelector(state => state);


    return (
        <>
            <ScrollView horizontal={false} pagingEnabled={false} bounces={false}
                        showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom: 200}}>
                <Dashboard_TopSection/>
                {
                    reduxState.UserDetails.wallets[0].tier !== Util.Constants.TIERS_LIST.C &&
                    <Dashboard_Tier/>
                }
                <Dashboard_QuickTransfers/>
                <Dashboard_MarketPlace/>
                {/*<Dashboard_Promotions/>*/}
            </ScrollView>
            <Dashboard_TransactionsList/>
        </>
    );
};
