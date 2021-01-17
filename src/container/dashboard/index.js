// @flow
import * as React from 'react';
import {View, ScrollView, RefreshControl} from 'react-native';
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
    const [refreshing, setRefreshing] = React.useState(false);
    //used to show and hide txn list
    const modalRef = React.useRef();
    // const dispatch =

    React.useEffect(() => {
        setTimeout(() => {

        }, 2000);
    }, []);

    const onRefresh = async () => {
        try {
            //todo check with business if we have to show an error message in case of not able to get data while refreshing
            setRefreshing(true);
            await Util.SharedProcess.GetWalletDetails(reduxState.UserDetails.wallets[0].id);
            setRefreshing(false);
        } catch (e) {
            setRefreshing(false);
        }
    };

    const handleScroll = ({nativeEvent}) => {
        const {layoutMeasurement, contentOffset, contentSize} = nativeEvent;
        const scrollPosition = contentOffset.y;
        const reachedToTheEnd = layoutMeasurement.height + contentOffset.y >=
            contentSize.height - 0;


        //check if we reached to the top or to the bottom
        if (scrollPosition <= 0) {
            dispatch(SetIsTabsShowing(true));
            modalRef.current.open();
            return;
        } else if (reachedToTheEnd) {
            dispatch(SetIsTabsShowing(false));
            modalRef.current.close();
            return;
        }
        //go up
        if (scrollPosition > currentOffset.current) {
            if (nativeEvent.contentOffset.y > currentOffset.current + 30) {
                if (reduxState.IsTabsShowing === false) {
                    modalRef.current.close();
                } else {
                    dispatch(SetIsTabsShowing(false));
                }
                currentOffset.current = scrollPosition;
            }
        } else {
            //go down
            if (nativeEvent.contentOffset.y < currentOffset.current - 30) {
                if (reduxState.IsTabsShowing === true) {
                    modalRef.current.open();
                } else {
                    dispatch(SetIsTabsShowing(true));
                }
                currentOffset.current = scrollPosition;
            }
        }
    };

    return (
        <>
            <ScrollView horizontal={false} pagingEnabled={false} bounces={true} scrollEventThrottle={16}
                        onScroll={handleScroll}
                        refreshControl={<RefreshControl style={{backgroundColor: AppStyles.body_bg_color_1}}
                                                        tintColor={'#fff'} colors={['#fff']} refreshing={refreshing}
                                                        onRefresh={onRefresh}/>}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{
                            paddingBottom: 200 + AppStyles.tabs_height,
                            backgroundColor: AppStyles.body_bg_color_4,
                        }}>
                <Dashboard_TopSection/>
                {
                    reduxState.UserDetails.wallets[0].tier !== Util.Constants.TIERS_LIST.C &&
                    <Dashboard_Tier/>
                }
                <Dashboard_QuickTransfers/>
                <Dashboard_MarketPlace/>
                {/*<Dashboard_Promotions/>*/}
            </ScrollView>
            <Dashboard_TransactionsList modalRef={modalRef}/>
        </>
    );
};
