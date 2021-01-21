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
    const {t, i18n} = useTranslation();
    const [data, setData] = React.useState(null);
    const [selectedTabIndex, setSelectedTabIndex] = React.useState(0);
    const [showFilter, setShowFilter] = React.useState(false);
    const dispatch = useDispatch();
    //used to show the loader over the page(on clear all for example)
    const [isLoaderShowing, setIsLoaderShowing] = React.useState(false);
    const searchValues = React.useRef<{ dateFrom: string, dateTo: string, txnType: string, sign: string }>({});
    const pageDetails = React.useRef<{ pageNumber: number, recordPerPage: number, numberOfRecords: null | number }>({
        pageNumber: 0,
        recordPerPage: 20,
        numberOfRecords: null,
    });

    React.useEffect(() => {
        const {pageNumber} = pageDetails.current;
        callAPI(pageNumber);
    }, []);

    const goBack = React.useCallback(() => {
        props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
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
                if(data === null) {
                    setData([]);
                }
            }else {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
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
            switch (selectedIndex) {
                case 0:
                    //all transaction
                    searchValues.current.sign = undefined;
                    await callAPI(0);
                    break;
                case 1:
                    searchValues.current.sign = API.CONSTANTS.TRANSACTIONS_SIGNS.CREDIT;
                    await callAPI(0);
                    break;
                case 2:
                    searchValues.current.sign = API.CONSTANTS.TRANSACTIONS_SIGNS.DEBIT;
                    await callAPI(0);
                    break;
                default:
                    searchValues.current.sign = undefined;
                    await callAPI(0);

            }

        }
    }, [selectedTabIndex]);

    const onSearch = React.useCallback(async (values: { dateFrom?: string, dateTo?: string, type?: string }) => {
        searchValues.current.dateTo = values.dateTo;
        searchValues.current.dateFrom = values.dateFrom;
        searchValues.current.txnType = values.type;
        await callAPI(0);
    }, [searchValues.current]);

    const navigateToDetails = React.useCallback((id) => {
        props.navigation.push('transactionDetails', {txnId: id});
    }, []);

    const itemRender = React.useCallback(({item}) => {
        const showData = Util.Functions.GetTransactionListData(item);
        /*
        //first one is the default for non know types
        ----Pay Wallet / PAY_MOBILE /SEND_MONEY
            counterpartPartyNameAr - title
            transactionRequestType - sub-title
            LOGO - Text / IMG when available
            transactionType: 'credit" amount in black 'debit' in red with minus
            transactionDateAndTime: for date and time
        ----PAY_STATIC_QR / PAY_DYNAMIC_QR
            counterpartPartyNameAr - title
            transactionRequestType - sub-title
            LOGO - Text / IMG when available
            transactionType: 'credit" amount in black 'debit' in red with minus
            transactionDateAndTime: for date and time
        ----CIN_CARD_VISA / CIN_CARD_MASTER / CIN_CARD_MADA /CIN_APPLEPAY
            transactionRequestType - Title (from our translation  + cardSuffix)
            "Add Money" - Static value
            LOGO - Visa/master/mada/apple LOGO -- from our side
            transactionType: 'credit" amount in black 'debit' in red with minus
            transactionDateAndTime: for date and time
        ----COUT_SARIE
            counterpartPartyNameAr - title
            transactionRequestType - sub-title
            LOGO - TEXT
            transactionType: 'credit" amount in black 'debit' in red with minus
            transactionDateAndTime: for date and time
        ----COUT_BANK_ACCOUNT:
            counterpartIBAN - title
            transactionRequestType - sub-title
            LOGO - STATIC Icon
            transactionType: 'credit" amount in black 'debit' in red with minus
            transactionDateAndTime: for date and time
         */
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
        <View style={{backgroundColor: AppStyles.body_bg_color_5, flex: 1}}>
            <AppHeader headerText={t('transactions.transactions')} leftIcon={{icon: 'Back', action: goBack}}
                       style={{backgroundColor: AppStyles.primary_color_2}}
                       rightIcon={[{
                           icon: 'Filter',
                           fill: AppStyles.base_color_10,
                           action: () => (setShowFilter(true)),
                       }]}>
                <View style={{flex: 1, justifyContent: 'flex-end'}}>
                    <Tabs type={1} items={[t('transactions.all'), t('transactions.income'), t('transactions.expense')]}
                          onPress={onTabChanged}
                          activeTab={selectedTabIndex}
                          color={AppStyles.base_color_10}/>
                </View>
            </AppHeader>
            <View style={{padding: AppStyles.page_padding, paddingBottom:100}}>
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
                <TransactionSearch
                    initialValues={
                        {
                            dateFrom: searchValues.current.dateFrom,
                            dateTo: searchValues.current.dateTo,
                            type: searchValues.current.txnType,
                        }
                    }
                    onClose={() => {
                        setShowFilter(false);
                    }} onSearch={onSearch}/>
            }
            <Loader visible={isLoaderShowing}/>
        </View>
    );
};
