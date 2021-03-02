// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {ListView} from '../../components/ListView';
import {ListView_FlatListItemWithMoreMenu} from '../../components/ListView.FlatListItemWithMoreMenu';
import {AppStyles} from '../../App.style';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {useDispatch} from 'react-redux';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import {Tabs} from '../../components/Tabs';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ManageRequest} from './manageRequest';
import {PrivateRoutes} from '../../routes/RoutesList';

type Props = {};
export const Requests_RequestList = (props: Props) => {
    const {t, i18n} = useTranslation();
    const dispatch = useDispatch();
    const [data, setData] = React.useState(null);
    const [selectedTabIndex, setSelectedTabIndex] = React.useState(0);
    const [showFilter, setShowFilter] = React.useState(false);
    const [actionType, setActionType] = React.useState<{ type: null | 'approve' | 'reject' | 'cancel', id?: string }>(null);
    const searchValues = React.useRef<{ onlyPending: boolean, requestUserRole: string }>({
        onlyPending: true,
        requestUserRole: API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER,
    });
    // const pageDetails = React.useRef<{ pageNumber: number, recordPerPage: number, numberOfRecords: null | number }>({
    //     pageNumber: 0,
    //     recordPerPage: 10,
    //     numberOfRecords: null,
    // });

    React.useEffect(() => {
        callAPI(0);
    }, []);

    const goBack = React.useCallback(() => {
        props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
    }, []);


    const callAPI = async (pageNumber = 0) => {
        try {
            if (pageNumber === 0) {
                setData(null);
            }
            const response = await API.API_Calls.MoneyRequest.moneyRequestListInquiry({
                limit: 20,
                offset: 0,
                onlyPending: searchValues.current.onlyPending,
                requestUserRole: searchValues.current.requestUserRole,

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
                const newData = Util.Functions.SortSectionListOnTitle(pageNumber === 0 ? [] : data, response.body.moneyRequests);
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

    /**
     * this api should not called because there is not pagination in the API
     * @type {function(): Promise<R>}
     */
    const onLoadMore = React.useCallback(async () => {
        return new Promise(async (resolve) => {
            resolve();
        });
    }, []);

    const onRefresh = React.useCallback(async () => {
        return new Promise(async (resolve) => {
            //get list and start from page 0
            await callAPI(0);
            // pageDetails.current = {...pageDetails.current, pageNumber: 0};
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
                    searchValues.current.requestUserRole = API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER;
                    await callAPI(0);
                    break;
                case 1:
                    searchValues.current.requestUserRole = API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER;
                    await callAPI(0);
                    break;
                default:
                    searchValues.current.requestUserRole = API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.RECEIVER;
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

    const moreMenuAction = (id) => {
        console.log(id);
    };

    const manageRequest = (id: string, type: string) => {
        setActionType({type: type, id: id});
    };

    const onUpdateClosed = React.useCallback(async (withRefresh) => {
        if (withRefresh === true) {
            setActionType(null);
            await callAPI(0);
        } else {
            setActionType(null);
        }
    }, []);

    const openDetails = (id) => {
        props.navigation.push(PrivateRoutes.REQUEST_MONEY.DETAILS, {id: id});
    };

    const imageRender = React.useCallback((item, title) => {
            if (searchValues.current.requestUserRole === API.CONSTANTS.REQUEST_MONEY_LIST_USER_ROLE.REQUESTER) {
                return {
                    icon: item.receiverLogo ? Util.Functions.GetProfileImageURI(item.receiverLogo) : null,
                    logoType: item.receiverLogo ? 'img' : 'text',
                    color: AppStyles.base_color_10,
                    bg: Util.Functions.GetNameBgColor(title),
                };
            }
            return {
                icon: item.requesterLogo ? Util.Functions.GetProfileImageURI(item.requesterLogo) : null,
                logoType: item.requesterLogo ? 'img' : 'text',
                color: AppStyles.base_color_10,
                bg: Util.Functions.GetNameBgColor(title),
            };
        }
        ,
        [selectedTabIndex],
    );

    const itemRender = React.useCallback(({item}) => {
        const actionsList = [];
        const isIncomingTabSelected = selectedTabIndex === 0;
        const itemStatus = item.status;
        const isAR = i18n.language === Util.Constants.LANGUAGES.AR;
        let title;


        if (isIncomingTabSelected === true) {
            title = isAR === true ? item.requesterNameAr : item.requesterNameEn;
        } else {
            title = isAR === true ? item.receiverNameAr : item.receiverNameEn;
        }

        if (isIncomingTabSelected === true && itemStatus === API.CONSTANTS.REQUEST_MONEY_LIST_STATUSES.REQUESTED) {
            actionsList.push(
                {label: t('requests.approve'), action: manageRequest.bind(this, item.id, 'approve'), type: 'primary'},
                {label: t('requests.reject'), action: manageRequest.bind(this, item.id, 'reject'), type: 'tertiary'},
            );
        } else if (isIncomingTabSelected === false && itemStatus === API.CONSTANTS.REQUEST_MONEY_LIST_STATUSES.REQUESTED) {
            actionsList.push(
                {
                    label: t('requests.cancelButt'),
                    action: manageRequest.bind(this, item.id, 'cancel'),
                    type: 'tertiary',
                },
            );
        }

        let icon = imageRender(item, title);


        return (
            <ListView_FlatListItemTransactional id={item.id} onPress={openDetails} iconType={icon.logoType}
                                                leftIcon={icon?.icon}
                                                iconSettings={{
                                                    bg: icon?.bg,
                                                    iconColor: icon?.color,
                                                }}
                                                firstRow={{
                                                    leftValue: title,
                                                    rightValue: {
                                                        val: Util.Functions.MoneyFormat(item.amount.value),
                                                        currency: item.amount.currency,
                                                    },
                                                }}
                                                secRow={{
                                                    leftValue: item.status,
                                                    rightValue: item.timeFormat,
                                                }}
                                                iconSettings={{
                                                    iconColor: AppStyles.base_color_10,
                                                    bg: AppStyles.primary_color_2,
                                                }}
                                                actions={actionsList}
            />
        );
    }, [selectedTabIndex]);

    return (
        <>
            <View style={{backgroundColor: AppStyles.body_bg_color_5, flex: 1}}>
                <AppHeader headerText={t('requests.requests')} leftIcon={{icon: 'Back', action: goBack}}
                           style={{backgroundColor: AppStyles.primary_color_2}}>
                    <View style={{flex: 1, justifyContent: 'flex-end'}}>
                        <Tabs type={1} items={[t('requests.incomingReq'), t('requests.outgoingReq')]}
                              onPress={onTabChanged}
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
                    actionType !== null &&
                    <ManageRequest id={actionType.id} type={actionType.type} refresh={onUpdateClosed.bind(this, true)}
                                   onClose={onUpdateClosed}/>
                }
            </View>

        </>
    );
};
