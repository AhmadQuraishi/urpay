// @flow
import * as React from 'react';
import {Modal, ScrollView, View} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-community/async-storage';
import API from '../../api';
import {AppHeader} from '../../components/AppHeader';
import {Navigation_MoreNav_Item} from '../../components/Navigation.moreNav/navItem';
import {Util} from '../../util';
import {ClearReducer} from '../../redux/redux.actions/clearRedcuers';
import {LOGIN_STATUS, SetLoginStatus} from '../../redux/redux.actions/setLoginStatus';
import {useTranslation} from 'react-i18next';
import PageContainer from '../../components/PageContainer';
import style from '../../components/Navigation.moreNav/_style';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {getBuildNumber, getUniqueId, getVersion} from 'react-native-device-info';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import { Pages_LanguagesList } from "../../components/Pages.LanguagesList";


type Props = {
    show: boolean,
    close: ()=>void,
};
export const MoreOptions = (props: Props): any => {
    const [showLanguageSelection, setShowLanguageSelection] = React.useState(false);
  const { t } = useTranslation();
  const reduxState: ReducerTypes = useSelector(state => state);
  const dispatch = useDispatch();
  const navigation = useNavigation();


    const logout = async () => {
        try {
            let poi = await AsyncStorage.getItem('poiNumber');
            const response = await API.API_Calls.Authentication.removeDevice({
                poiNumber: poi,
                deviceId: getUniqueId(),
                removalType: 'TRUSTED',

            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger', false));
                console.log('log error');
                props.close;
                return;
            }
            await removeAsync()
        } catch (e) {
            console.log(e);
            props.close;
            removeAsync();
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
        }

    };


    const removeAsync = async () => {
        await AsyncStorage.clear();
        await AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.SHOW_TOUR, 'false');
        await Util.Functions.ResetBio();
        dispatch(ClearReducer());
        API.clearHeaderData();
        dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_NOT_REGISTERED));
        dispatch(SetToast(t('general.messages.22'), 'success'));
        navigation.navigate('Registration');
    };

    const changeLanguage = async (lang) => {
        Util.Functions.ChangeLanguage(lang);
    };
  const toggleLanguageSelection = () => {
    setShowLanguageSelection(!showLanguageSelection);
  };

    const options = React.useRef([
        {
            name: 'changeLanguage',
            label: t('general.changeLanguage'),
            icon: 'Language',
            onPress: changeLanguage,
        },
        {
            name: 'logout',
            label: t('loginWithCamera.forgetMe'),
            icon: 'Logout',
            onPress: logout,
        },
    ]).current;

    return (
        <Modal visible={props.show} animationType={'slide'}>
            <PageContainer withPadding={false}>
                <AppHeader leftIcon={{icon: 'Cancel', action: props.close}} headerText={t('loginWithCamera.more')}/>
                <PageContainer withPadding={true} withScroll={true}>
                  <Navigation_MoreNav_Item index={-1} onPress={toggleLanguageSelection}
                                           label={t('general.changeLanguage')}
                                           route={{}} isFocused={false} iconName={'Language'}/>
                  <Navigation_MoreNav_Item index={-1} onPress={logout}
                                           label={t('loginWithCamera.forgetMe')}
                                           route={{}} isFocused={false} iconName={'Logout'}/>
                </PageContainer>
                <View style={[style.versionContainer]}>
                    <Text size={3}
                          style={{color: AppStyles.base_color_3}}>{t('general.version')} {getVersion()} ({t('general.build')} {getBuildNumber()})</Text>
                </View>
            </PageContainer>
          {
            showLanguageSelection === true &&
            <Pages_LanguagesList close={toggleLanguageSelection}/>
          }
        </Modal>
    );
};
