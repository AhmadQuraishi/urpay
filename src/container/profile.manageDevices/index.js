// @flow
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import API from '../../api';
import style from './style';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ManageDevices_Item} from './item';
import {Loader} from '../../components/Loader';
import {Util} from '../../util';
import {Title} from '../../components/Title';
import {AppStyles} from '../../App.style';

type Props = {};
export const Profile_ManageDevices = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [devicesList, setDevicesList] = React.useState<{ os: 'Android' | 'IOS', name: string, dateTime: string, token: string }[]>(null);
    const [loading, setLoading] = React.useState(false);

    React.useEffect(() => {
        getDevicesList();
    }, []);

    const getDevicesList = async () => {
        try {
            const response = await API.API_Calls.Authentication.getDevicesList({
                poiNumber: reduxState.UserDetails.poiNumber,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                setDevicesList([]);
                return;
            }

            //set devices list in the state
            Util.Functions.LayoutAnimation('easeInEaseOut');
            setDevicesList(response.body.map(device => ({
                        token: device.token,
                        id: device.id,
                        name: device.name,
                        dateTime: device.lastSeenDateTime,
                        os: device.os,
                    }
                )),
            );
            setLoading(false);
        } catch (e) {
            setDevicesList([]);
            setLoading(false);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }
    };

    const removeDevice = async (deviceId) => {
        try {
            //will stop loader in getDevicesList function
            setLoading(true);
            const response = await API.API_Calls.Authentication.removeDevice({
                poiNumber: reduxState.UserDetails.poiNumber,
                removalType:"LOGGED",
                deviceId: deviceId,

            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                setLoading(false);
                return;
            }
            dispatch(SetToast(t('profile.messages.2'), 'success'));
            getDevicesList();
        } catch (e) {
            console.log(e);
            setLoading(false);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }

    };


    const onRemoveAlert = (deviceId: string) => {
        Util.Functions.Alert('Remove Device', 'Are you sure you want to remove', 'aa', 'Yes', 'Cancel', async (id, isSuccess) => {
            if (isSuccess) {
                removeDevice(deviceId);
            }

        });

    };

    const goBack = () => {
        props.navigation.goBack();
    };
    return (
        <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>
            <AppHeader headerText={t('profile.manageDevices')} leftIcon={{icon: 'Back', action: goBack}}/>
            <PageContainer withPadding={true} withScroll={true} style={{paddingTop: 20}}
                           bgColor={AppStyles.body_bg_color_5}>
                <Title title={t('profile.loggedInDevices')} style={{marginBottom: 20}}/>
                {
                    devicesList === null ?
                        <ActivityIndicator/>
                        :
                        devicesList.map(device => (
                            <ManageDevices_Item id={device.id} type={device.os} name={device.name} dateTime={device.dateTime}
                                                removeAction={onRemoveAlert.bind(this, device.id)}/>
                        ))
                }
            </PageContainer>
            <Loader visible={loading}/>
        </PageContainer>
    );
};
