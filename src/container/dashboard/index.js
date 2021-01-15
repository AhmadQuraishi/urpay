// @flow
import * as React from 'react';
import {ScrollView, RefreshControl} from 'react-native';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {Dashboard_TopSection} from './topSection';
import {Dashboard_QuickTransfers} from './quickTransfers';
import {Dashboard_MarketPlace} from './marketPlace';
import {Promotions} from '../../components/Promotions';
import {Dashboard_Promotions} from './promotions';
import {Dashboard_TransactionsList} from './transactionList';
import {Dashboard_Tier} from './tier';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';

type Props = {};
export const Dashboard = (props: Props): any => {
    const currentOffset = React.useRef(0);
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    // const dispatch =

    const onRefresh = React.useCallback(() => {

    }, []);

    const handleScroll = ({nativeEvent}) => {
        const scrollPosition = nativeEvent.contentOffset.y;
        //go up
        if (scrollPosition > currentOffset.current) {
            if (nativeEvent.contentOffset.y > currentOffset.current + 20) {
                dispatch(SetIsTabsShowing(false));
            }
        } else {
            //go down
            dispatch(SetIsTabsShowing(true));
        }

        console.log(nativeEvent.contentOffset.y);
    };

    return (
        <>
            <ScrollView horizontal={false} pagingEnabled={false} bounces={true} scrollEventThrottle={16}
                        onScroll={handleScroll}
                // refreshControl={<RefreshControl tintColor={"#fff"} colors={['#fff']} refreshing={true} onRefresh={onRefresh}/>}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{paddingBottom: 200 + AppStyles.tabs_height}}>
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
