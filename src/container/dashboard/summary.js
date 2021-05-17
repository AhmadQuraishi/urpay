// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './summary.style';
import {Dashboard_HeaderText} from './headerText';
import {AppStyles} from '../../App.style';
import {Tabs} from '../../components/Tabs';
import Card from '../../components/Card';
import {Section_Container} from '../../components/Section.Container';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import {useDispatch, useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../routes/RoutesList';

type Props = {};
export const Dashboard_Summary = (props: Props): * => {
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    const navigation = useNavigation();
    const [activeTabIndex, setActiveTabIndex] = React.useState(0);
    const [data, setData] = React.useState(null);

    React.useEffect(() => {
        switch (activeTabIndex) {
            case 0:
                getTransactionsList();
                break;
            case 1:
                getRequestsList();
                break;
            case 2:
                break;
        }
    }, [activeTabIndex]);

    const expand = React.useCallback(() => {
        switch (activeTabIndex) {
            case 0:
                navigation.push(PrivateRoutes.DASHBOARD.TRANSACTIONS_LIST);
                break;
            case 1:
                navigation.navigate(PrivateRoutes.REQUEST_MONEY.LIST);
                break;
        }
    }, [activeTabIndex]);

    const onTabChange = (index: number) => {
        setActiveTabIndex(index);
    };


    const getRequestsList = async () => {
        try {
            setData(null);
            const response = await API.API_Calls.MoneyRequest.moneyRequestListInquiry({
                limit: 3,
                offset: 0,
                onlyPending: true,
                requestUserRole: API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                // //update number of records
                // pageDetails.current = {
                //     ...pageDetails.current,
                //     pageNumber: pageDetails.current.pageNumber + 1,
                //     numberOfRecords: response.body.transactionsCount,
                // };
                const newData = Util.Functions.SortSectionListOnTitle([], response.body.moneyRequests);
                setData(newData);
            }
        } catch (e) {
            if (e.errorCode === 'E430075') {
                setData([]);
            } else {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        }
    };

    const getTransactionsList = async () => {
        try {
            setData(null);
            const data = [];
            const response = await API.API_Calls.Transfers.transactionHistory({
                offset: 0,
                limit: 3,
                walletNum: reduxState.UserDetails.wallets[0].id,
            });
            if (response.withError !== true) {
                for (let x = 0; x < response.body.transactions.length; x++) {
                    const dataToMerge = response.body.transactions[x].data;
                    data.push(...dataToMerge);
                }
                if (data.length === 0) {
                    props.modalRef.current.close();
                } else {
                    setData(data);
                }
            }
        } catch (e) {
            setData([]);
        }
    };


    const RenderItem = ({item, index}) => {
        const showData = Util.Functions.GetTransactionListData(item);
        return (
            <Section_Container style={{marginHorizontal: index === 1 ? 16 : 0}} actions={[
                {label: 'Share', icon: 'Share', iconColor: AppStyles.primary_color_3},
                {label: 'Share', icon: 'Share', iconColor: AppStyles.primary_color_3},
                {label: 'Share', icon: 'Share', iconColor: AppStyles.primary_color_3}]}
                               title={showData.title} status={showData.subTitle} amount={showData.amount}
                               currency={showData.currency}
                               icon={{
                                   type: showData.logoType,
                                   bg: showData.icon?.bg,
                                   label: showData.title,
                                   icon: {name: showData.icon?.icon, color: showData.icon?.color},
                               }}/>
        );
    };


    return (
        <View style={{paddingHorizontal: AppStyles.page_padding}}>
            <Card style={style.mainContainer}>
                <Dashboard_HeaderText title={'Summary'} seeAllAction={expand}/>
                <Tabs onPress={onTabChange} activeTab={activeTabIndex} items={['Transactions', 'Requests', 'Messages']}
                      type={1}
                      color={AppStyles.primary_color_3} style={style.tabsStyle}/>

            </Card>
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                {
                    data === null ?
                        <View style={{flex: 1}}>
                            <ActivityIndicator size={'small'} color={AppStyles.primary_color_3}/>
                        </View>
                        :
                        data.map((x, index) => (
                            <RenderItem key={index} index={index} item={x}/>
                        ))

                }
            </View>
        </View>
    );
};
