// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppStyles} from '../../App.style';
import style from './walletTransactions.style';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ListView} from '../../components/ListView';
import {Util} from '../../util';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import API from '../../api';
import type {SearchValuesType} from './search';
import moment from 'moment';
import {SetToast} from '../../redux/redux.actions/setToast';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import Card from '../../components/Card';
import {Tabs} from '../../components/Tabs';
import {TransactionSearch} from './search';
import Text from '../../components/Text';
import {Button_Icon} from '../../components/Button.Icon';
import {useNavigation} from '@react-navigation/core';

type Props = {};
export const _WalletTransactions = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const {t, i18n} = useTranslation();
    const [data, setData] = React.useState(null);
    const [selectedTabIndex, setSelectedTabIndex] = React.useState(0);
    const [showFilter, setShowFilter] = React.useState(false);
    const searchValues = React.useRef<SearchValuesType>({});
    const pageDetails = React.useRef<{ pageNumber: number, recordPerPage: number, numberOfRecords: null | number }>({
        pageNumber: 0,
        recordPerPage: 20,
        numberOfRecords: null,
    });

    React.useEffect(() => {
        const {pageNumber} = pageDetails.current;
        callAPI(pageNumber);
    }, []);

    const callAPI = async (pageNumber = 0) => {
        try {
            if (pageNumber === 0) {
                setData(null);
            }


            const response = await API.API_Calls.Transfers.transactionHistory({
                walletNum: reduxState.UserDetails.wallets[0].id,
                offset: pageNumber * pageDetails.current.recordPerPage,
                limit: pageDetails.current.recordPerPage,
                sign: searchValues.current.sign,
                type: searchValues.current.txnType,
                dateFrom: searchValues.current.dateFrom?.format('DD/MM/YYYY'),
                dateTo: searchValues.current.dateTo?.format('DD/MM/YYYY'),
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

                const newData = Util.Functions.SortSectionListOnTitle(pageNumber === 0 ? [] : data, response.body.transactions);
                setData(newData);
            }
        } catch (e) {
            if (e?.errorCode === 'E430063') {
                if (data === null) {
                    setData([]);
                }
            } else {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        }
    };

    const onLoadMore = async () => {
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

    };

    const onRefresh = async () => {
        return new Promise(async (resolve) => {
            //get list and start from page 0
            await callAPI(0);
            pageDetails.current = {...pageDetails.current, pageNumber: 0};
            resolve();
        });
    };

    /**
     * Change selected tab
     * */
    const onTabChanged = React.useCallback(async (selectedIndex) => {
        if (selectedIndex !== selectedTabIndex) {
            setSelectedTabIndex(selectedIndex);
            switch (selectedIndex) {
                case 0:
                    //all transaction
                    searchValues.current = {};
                    await callAPI(0);
                    break;
                case 1:
                    searchValues.current = {};
                    searchValues.current.sign = API.CONSTANTS.TRANSACTIONS_SIGNS.CREDIT;
                    await callAPI(0);
                    break;
                case 2:
                    searchValues.current = {};
                    searchValues.current.sign = API.CONSTANTS.TRANSACTIONS_SIGNS.DEBIT;
                    await callAPI(0);
                    break;
                default:
                    searchValues.current = {};
                    await callAPI(0);

            }

        }
    }, [selectedTabIndex]);

    const onSearch = React.useCallback(async (values: SearchValuesType) => {
        let dateFrom, dateTo;
        switch (values.selectedDateType) {
            case 'today':
                dateFrom = moment();
                dateTo = moment();
                break;
            case 'yesterday':
                dateFrom = moment().subtract(1, 'days');
                dateTo = moment().subtract(1, 'days');
                break;
            case 'last7Dasy':
                dateFrom = moment().subtract(7, 'days');
                dateTo = moment();
                break;
            case 'dateRange':
                dateFrom = values.dateFrom;
                dateTo = values.dateTo;
                break;
        }

        searchValues.current.selectedDateType = values.selectedDateType;
        searchValues.current.dateTo = dateTo;
        searchValues.current.dateFrom = dateFrom;
        searchValues.current.txnType = values.type;
        await callAPI(0);
    }, [searchValues.current]);

    const navigateToDetails = React.useCallback((id) => {
        navigation.push('transactionDetails', {txnId: id});
    }, []);

    const itemRender = React.useCallback(({item}) => {
        const showData = Util.Functions.GetTransactionListData(item);
        return (
            <ListView_FlatListItemTransactional id={showData.id}
                                                iconType={showData.logoType}
                                                onPress={navigateToDetails}
                                                leftIcon={showData.icon?.icon}
                                                iconSettings={{
                                                    bg: showData.icon?.bg,
                                                    iconColor: showData.icon?.color,
                                                }}
                                                firstRow={{
                                                    leftValue: showData.title,
                                                    rightValue: {
                                                        val: showData.amount,
                                                        currency: showData.currency,
                                                    },
                                                }}
                                                secRow={{
                                                    leftValue: showData.subTitle,
                                                    rightValue: showData.dateTime,
                                                }}
                                                transactionType={showData.type}

            />
        );
    }, []);


    return (
        <View>
            <Card style={style.mainContainer}>
                <View style={style.tabTitleContainer}>
                    <Text size={5} weight={'bold'} style={{color: AppStyles.base_color_4}}>
                        Transactions
                    </Text>
                    <Button_Icon icon={'Filter'} color={AppStyles.primary_color_3} size={20}
                                 onPress={setShowFilter.bind(this, true)}/>
                </View>
                <Tabs type={1} items={[t('transactions.all'), t('transactions.income'), t('transactions.expense')]}
                      onPress={onTabChanged}
                      activeTab={selectedTabIndex}
                      color={AppStyles.primary_color_3} style={style.tabsStyle}/>
            </Card>
            {
                /*show the list*/
                data === null ? <ActivityIndicator/> :
                    <ListView data={data} isSectionList={true} onLoadMore={onLoadMore}
                              renderComponent={itemRender}
                              onRefresh={onRefresh}/>
            }
            {
                showFilter &&
                <TransactionSearch
                    initialValues={
                        {
                            sign: searchValues.current.sign,
                            selectedDateType: searchValues.current.selectedDateType,
                            dateFrom: searchValues.current.dateFrom,
                            dateTo: searchValues.current.dateTo,
                            type: searchValues.current.txnType,
                        }
                    }
                    onClose={() => {
                        setShowFilter(false);
                    }} onSearch={onSearch}/>
            }
        </View>
    );
};
