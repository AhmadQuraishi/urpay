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

type Props = {};
export const Notifications = (props: Props) => {
    const {t} = useTranslation();
    const [data, setData] = React.useState(null);
    const dispatch = useDispatch();
    const searchValues = React.useRef<{}>(null);
    const pageNumber = React.useRef<number>(0);

    React.useEffect(() => {
        API.API_Calls.Notifications.notificationRetained({});
    }, []);

    const onLoadMore = React.useCallback(() => {

    }, []);

    const onRefresh = React.useCallback(async () => {
        try {
            const response = await API.API_Calls.Notifications.notificationRetained({
                limit: 10,
                offset: pageNumber.current,
            });
            if(response.withError === true){
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }else{
                response.body.recordsPagination.
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    }, []);

    const itemRender = React.useCallback(({item}) => {
        return (<ListView_FlatListItemWithMoreMenu iconType={} actions={} menuOptions={} subTitle={} id={} title={}
                                                   leftIcon={}/>);
    }, []);
    return (
        <View style={{flex: 1}}>
            <AppHeader headerText={t('notifications.notifications')}/>
            <View style={{padding: AppStyles.page_padding}}>
                {
                    props.data === null ? <ActivityIndicator/> :
                        <ListView data={data} isSectionList={true} onLoadMore={onLoadMore} renderComponent={}
                                  onRefresh={onRefresh}/>
                }
            </View>
        </View>
    );
};
