// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './style';
import {AppHeader} from '../../components/AppHeader';
import API from '../../api';
import {useTranslation} from 'react-i18next';
import {AppStyles} from '../../App.style';
import {ListView} from '../../components/ListView';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ListView_FlatListItemWithMoreMenu} from '../../components/ListView.FlatListItemWithMoreMenu';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import Text from '../../components/Text';
import {Loader} from '../../components/Loader';
import type {ReducerTypes} from '../../redux/redux.reducers';
import PageContainer from '../../components/PageContainer';
import SetNotificationsCounter from '../../redux/redux.actions/setNotificationsCounter';

type Props = {};
export const Notifications = (props: Props) => {
    const {t} = useTranslation();
    const [data, setData] = React.useState(null);
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    //used to show the loader over the page(on clear all for example)
    const [isLoaderShowing, setIsLoaderShowing] = React.useState(false);
    const searchValues = React.useRef<{}>(null);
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

    const callAPI = async (pageNumber) => {
        try {
            const response = await API.API_Calls.Notifications.notificationRetained({
                notificationMethod: 'INBOX',
                offset: pageNumber * 10,
                limit: 10,
                relationType: API.CONSTANTS.NOTIFICATION_RELATION_TYPES.WALLET_NUM,
                relationValue: reduxState.UserDetails.wallets[0].id,
                includeDeletedMessages: 'N',
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                //update number of records
                dispatch(SetNotificationsCounter(response.body.transactionsCountDetails.recordsCount));
                pageDetails.current = {
                    ...pageDetails.current,
                    pageNumber: pageDetails.current.pageNumber + 1,
                    numberOfRecords: response.body.transactionsCountDetails.recordsCount,
                };
                const newData = Util.Functions.SortSectionListOnTitle(data, response.body.retainedMessagesList);
                setData(newData);
                readAll();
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

    const readAll = async () => {
        try {
            const response = await API.API_Calls.Notifications.notificationManage({
                functionId: API.CONSTANTS.NOTIFICATIONS_CLEAR_FUNCTIONS.CLEAR_ALL_USER_NOTIFICATIONS,
                messageReadFlag: true,
                mode: API.CONSTANTS.NOTIFICATION_MANAGE_MODE.ALL,
            });
        } catch (e) {
            Util.Functions.Logging(e);
        }
    };

    const clearAllConfirmation = React.useCallback(() => {
        Util.Functions.Alert(t('notifications.clearAll'), t('notifications.messages.1'), '33', t('notifications.yes'), t('notifications.no'), async (id, isSuccess) => {
            if (isSuccess) {
                await clearAllAction();
            }
        });
    }, []);

    const clearAllAction = async () => {
        try {
            setIsLoaderShowing(true);
            const response = await API.API_Calls.Notifications.notificationManage({
                functionId: API.CONSTANTS.NOTIFICATIONS_CLEAR_FUNCTIONS.CLEAR_ALL_USER_NOTIFICATIONS,
                messageDeletedFlag: true,
                mode: API.CONSTANTS.NOTIFICATION_MANAGE_MODE.ALL,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                dispatch(SetToast(t('notifications.messages.2'), 'success'));
            }
            setIsLoaderShowing(false);
            callAPI(0);
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            setIsLoaderShowing(false);
        }
    };

    const clearOneNotification = async (notificationId) => {
        try {
            setIsLoaderShowing(true);
            const response = await API.API_Calls.Notifications.notificationManage({
                functionId: API.CONSTANTS.NOTIFICATIONS_CLEAR_FUNCTIONS.CLEAR_SPECIFIC_NOTIFICATION,
                messageId: notificationId,
                messageDeletedFlag: true,
                mode: API.CONSTANTS.NOTIFICATION_MANAGE_MODE.SINGLE,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                dispatch(SetToast(t('notifications.messages.3'), 'success'));
            }
            callAPI(0);
            setIsLoaderShowing(false);
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            setIsLoaderShowing(false);
        }
    };


    const itemRender = React.useCallback(({item}) => {
        return (
            <ListView_FlatListItemWithMoreMenu iconType={'icon'} leftIcon={'Profile'}
                                               menuOptions={[{
                                                   label: t('notifications.clear'),
                                                   action: clearOneNotification,
                                               }]}
                                               iconSettings={{iconColor: 'blue', bg: AppStyles.base_color_8}}
                                               subTitle={item.messageBody} id={item.messageId}
                                               title={item.messageHeader} sideText={item.timeFormat}/>);
    }, []);
    return (
        <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>
            <AppHeader headerText={t('notifications.notifications')} leftIcon={{icon: 'Back', action: goBack}}/>
            <View style={{padding: AppStyles.page_padding}}>
                {
                    props.data === null ? <ActivityIndicator/> :
                        <>
                            {pageDetails.current.numberOfRecords === null? <></>:<View style={style.row}>
                                {/*show number of notification and clear all action*/}
                                <Text size={5} style={{color: AppStyles.base_color_3}}>
                                    {
                                        t('notifications.youHave')
                                    }
                                    <Text size={5} weight={'bold'} style={{color: AppStyles.primary_color_2}}>
                                        {` ${pageDetails.current.numberOfRecords} ${t('notifications.notifications')} `}
                                    </Text>
                                    {t('notifications.today')}.
                                </Text>
                                <TouchableOpacity onPress={clearAllConfirmation}>
                                    <Text size={5} style={{color: AppStyles.primary_color_2}} weight={'bold'}>
                                        {t('notifications.clearAll')}
                                    </Text>
                                </TouchableOpacity>
                            </View>}
                            {/*show the list*/}
                            <ListView data={data} isSectionList={true} onLoadMore={onLoadMore}
                                      renderComponent={itemRender}
                                      onRefresh={onRefresh}/>
                        </>
                }
            </View>
            <Loader visible={isLoaderShowing}/>
        </PageContainer>
    );
};
