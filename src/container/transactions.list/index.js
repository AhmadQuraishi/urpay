// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import style from './style';
import Text from '../../components/Text';
import {ListView} from '../../components/ListView';
import {Loader} from '../../components/Loader';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {Tabs} from '../../components/Tabs';
import {TransactionSearch} from './search';

type Props = {};
export const TransactionsList = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const {t} = useTranslation();
    const [data, setData] = React.useState(null);
    const [selectedTabIndex, setSelectedTabIndex] = React.useState(0);
    const [showFilter, setShowFilter] = React.useState(false);
    const dispatch = useDispatch();
    //used to show the loader over the page(on clear all for example)
    const [isLoaderShowing, setIsLoaderShowing] = React.useState(false);
    const searchValues = React.useRef<{ dateFrom: string, dateTo: string, txnType: string }>({});
    const pageDetails = React.useRef<{ pageNumber: number, recordPerPage: number, numberOfRecords: null | number }>({
        pageNumber: 0,
        recordPerPage: 10,
        numberOfRecords: null,
    });

    React.useEffect(() => {
        const {pageNumber} = pageDetails.current;
        callAPI(pageNumber);
    }, []);

    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const callAPI = async (pageNumber = 0, type: string, sign: string) => {
        try {
            const response = await API.API_Calls.Transfers.transactionHistory({
                walletNum: reduxState.UserDetails.wallets[0].id,
                offset: pageNumber * 10,
                limit: 10,
                sign: sign,
                type: type,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                //update number of records
                pageDetails.current = {
                    ...pageDetails.current,
                    pageNumber: pageDetails.current.pageNumber + 1,
                    numberOfRecords: response.body.transactionsCount,
                };
                const newData = Util.Functions.SortSectionListOnTitle(data, response.body.transactions);
                setData(newData);
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    };


    const onLoadMore = React.useCallback(async () => {
        return new Promise(async (resolve) => {
            const {numberOfRecords, pageNumber, recordPerPage} = pageDetails.current;
            if ((pageNumber * recordPerPage) >= numberOfRecords) {
                resolve();
            } else {
                const newPageNumber = pageNumber + 1;
                await callAPI(newPageNumber);
                pageDetails.current = {...pageDetails.current, pageNumber: newPageNumber};
                resolve();
            }
        });

    }, [pageDetails, data]);

    const onRefresh = React.useCallback(async () => {
        return new Promise(async (resolve) => {
            //get list and start from page 0
            await callAPI(0);
            pageDetails.current = {...pageDetails.current, pageNumber: 0};
            resolve();
        });
    }, []);

    /**
     * Change selected tab
     * */
    const onTabChanged = React.useCallback(async (selectedIndex) => {
        if (selectedIndex !== selectedTabIndex) {
            setSelectedTabIndex(selectedIndex);
            setData(null);
            switch (selectedIndex) {
                case 0:
                    //all transaction
                    await callAPI(0, searchValues.current.txnType, undefined);
                    break;
                case 1:
                    await callAPI(0, searchValues.current.txnType, API.CONSTANTS.TRANSACTIONS_SIGNS.CREDIT);
                    break;
                case 2:
                    await callAPI(0, searchValues.current.txnType, API.CONSTANTS.TRANSACTIONS_SIGNS.DEBIT);
                    break;
                default:
                    await callAPI(0, searchValues.current.txnType, undefined);

            }

        }
    }, [selectedTabIndex]);

    const onSearch = React.useCallback(() => {
        console.log('SEARCH');
    }, []);

    const itemRender = React.useCallback(({item}) => {
        return (
            <ListView_FlatListItemTransactional iconType={'icon'} leftIcon={'Profile'}
                                                firstRow={{
                                                    leftValue: item.targetWalletDisplayName,
                                                    rightValue: {
                                                        val: item.transactionAmount.amount,
                                                        currency: item.transactionAmount.currency,
                                                    },
                                                }}
                                                secRow={{
                                                    leftValue: Util.Functions.GetTxnType(item.transactionType),
                                                    rightValue: item.timeFormat,
                                                }}
                                                iconSettings={{iconColor: 'blue', bg: AppStyles.base_color_8}}
            />
        );
    }, []);
    return (
        <View style={{backgroundColor: AppStyles.body_bg_color_5, flex: 1}}>
            <AppHeader headerText={t('transactions.transactions')} leftIcon={{icon: 'Back', action: goBack}}
                       style={{backgroundColor: AppStyles.primary_color_2}}
                       rightIcon={[{
                           icon: 'Filter',
                           fill: AppStyles.base_color_10,
                           action: () => (setShowFilter(true)),
                       }]}>
                <View style={{flex: 1, justifyContent: 'flex-end'}}>
                    <Tabs type={1} items={['All', 'Income', 'Expense']} onPress={onTabChanged}
                          activeTab={selectedTabIndex}
                          color={AppStyles.base_color_10}/>
                </View>
            </AppHeader>
            <View style={{padding: AppStyles.page_padding}}>
                {
                    /*show the list*/
                    props.data === null ? <ActivityIndicator/> :
                        <ListView data={data} isSectionList={true} onLoadMore={onLoadMore}
                                  renderComponent={itemRender}
                                  onRefresh={onRefresh}/>
                }
            </View>
            {
                showFilter &&
                <TransactionSearch initialValues={{}} onClose={() => {
                    setShowFilter(false);
                }} onSearch={onSearch}/>
            }
            <Loader visible={isLoaderShowing}/>
        </View>
    );
};
