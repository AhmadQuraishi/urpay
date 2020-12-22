// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import API from '../../api';
import {useTranslation} from 'react-i18next';
import {AppStyles} from '../../App.style';
import {ListView} from '../../components/ListView';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ListView_FlatListItemWithMoreMenu} from '../../components/ListView.FlatListItemWithMoreMenu';
import {useDispatch} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {call} from 'react-native-reanimated';
import {Util} from '../../util';

type Props = {};
export const Notifications = (props: Props) => {
    const {t} = useTranslation();
    const [data, setData] = React.useState(null);
    const dispatch = useDispatch();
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
                offset: pageNumber * 10,
                limit: 10,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                //update number of records
                pageDetails.current = {
                    ...pageDetails.current,
                    numberOfRecords: response.body.transactionsCountDetails.recordsCount,
                };
                const newData = Util.Functions.SortSectionListOnTitle(data, response.body.retainedMessagesList);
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
            resolve();
        });
    }, []);

    const menuActions = React.useCallback((actionId: string, rowIndex: number) => {
        console.log(actionId, rowIndex);
    }, []);

    const rowActions = React.useCallback((actionId: string, rowIndex: number) => {
        console.log(actionId, rowIndex);

    }, []);

    const itemRender = React.useCallback(({item}) => {
        return (
            <ListView_FlatListItemWithMoreMenu iconType={'icon'} leftIcon={'Profile'}
                                               iconSettings={{iconColor: 'blue', bg: AppStyles.base_color_8}}
                                               subTitle={item.messageBody} id={item.messageId}
                                               title={item.messageHeader} sideText={item.timeFormat}/>);
    }, []);

    return (
        <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_5}}>
            <AppHeader headerText={t('notifications.notifications')} leftIcon={{icon: 'Back', action: goBack}}/>
            <View style={{padding: AppStyles.page_padding}}>
                {
                    props.data === null ? <ActivityIndicator/> :
                        <ListView data={data} isSectionList={true} onLoadMore={onLoadMore} renderComponent={itemRender}
                                  onRefresh={onRefresh}/>
                }
            </View>
        </View>
    );
};
