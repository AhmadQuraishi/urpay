// @flow
/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */
import 'react-native-gesture-handler';
import React from 'react';
import axios from 'axios';
import {Provider, connect} from 'react-redux';
import {createStore} from 'redux';
import AsyncStorage from '@react-native-community/async-storage';
import {getDeviceName} from 'react-native-device-info';
import Reducers from './src/redux/redux.reducers';
import CustomToast from './src/components/customToast';
import MainRoutes from './src/routes';
import i18n, {initializeLang} from './src/i18next/i18n';
import {ActivityIndicator} from './src/components/ActivityIndicator';
import {OnStart} from './src/OnStart';
import {Util} from './src/util';
import {I18nManager, PanResponder, View} from 'react-native';
import {ComingSoon} from './src/components/ComingSoon';
import {LOGIN_STATUS, SetLoginStatus} from './src/redux/redux.actions/setLoginStatus';
import {ClearReducer} from './src/redux/redux.actions/clearRedcuers';
import API from './src/api';
import {SetToast} from './src/redux/redux.actions/setToast';


export const RootReducer = createStore(Reducers);

type StatesTypes = {
    loadedLang: boolean,
}

class App extends React.Component<{}, StatesTypes> {
    constructor(props) {
        super(props);

        this.state = {
            isLoggedIn: null,
            loadedLang: false,
            inactive: false,

        };

        axios.interceptors.request.use(request => {
            console.log('Starting Request', JSON.stringify(request));
            return request;
        });

        axios.interceptors.response.use(response => {
            console.log('Response:', response);
            return response;
        });

        // check if the session timed out
        axios.interceptors.response.use((response) => {
            return response;
        }, async (error) => {
            //check if another user logged in using same user name
            if (['E200986'].indexOf(error?.response?.data?.header?.status?.code) > -1) {
                RootReducer.dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_LOGGED_IN));
                return Promise.reject(error);
            } else if (['E700011'].indexOf(error?.response?.data?.header?.status?.code) > -1) {
                this.logUserOut();
            } else {
                return Promise.reject(error);
            }
        });


    }

    _panResponder = {};
    timer = 0;

    async componentDidMount(): * {
        const deviceName = await getDeviceName();
        //set device name globally to be accessed anywhere in the application.
        global.deviceName = deviceName;

        let lang = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.LANG);
        console.log("here are both languages", Util.Constants.LANGUAGES.EN==lang);
        console.log("here is waht inside",!
          [
              Util.Constants.LANGUAGES.EN,
              Util.Constants.LANGUAGES.AR,
              Util.Constants.LANGUAGES.UR,
              Util.Constants.LANGUAGES.BN,
              Util.Constants.LANGUAGES.HI,
              Util.Constants.LANGUAGES.TL,
          ].includes(lang));

        if (!
            [
                Util.Constants.LANGUAGES.EN,
                Util.Constants.LANGUAGES.AR,
                Util.Constants.LANGUAGES.UR,
                Util.Constants.LANGUAGES.BN,
                Util.Constants.LANGUAGES.HI,
                Util.Constants.LANGUAGES.TL,
            ].includes(lang)) {
            console.log("it dose Include it");
            await AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.LANG, Util.Constants.LANGUAGES.EN);
            lang = Util.Constants.LANGUAGES.EN;
        }
        initializeLang(lang || 'en', () => {
            Util.initializeLang();
            this.setState({loadedLang: true});

        });
        if (I18nManager.isRTL && lang === Util.Constants.LANGUAGES.EN) {
            Util.Functions.ChangeLanguage(Util.Constants.LANGUAGES.EN, false);
        }
    }

    logUserOut = async () => {
        try {
            await AsyncStorage.clear();
            await Util.Functions.ResetBio();
            RootReducer.dispatch(ClearReducer());
            API.clearHeaderData();
            RootReducer.dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_NOT_REGISTERED));
            RootReducer.dispatch(SetToast(i18n.t('general.messages.22'), 'warning'));
        } catch (e) {
            console.log(e);
        }
    };

    render() {
        if (this.state.loadedLang === false) {
            return <ActivityIndicator/>;
        }
        return (

            <Provider store={RootReducer}>
                <CustomToast isParent={true}>
                    <OnStart>
                        <MainRoutes/>
                        {/*<Pages_SendMoney/>*/}
                    </OnStart>
                </CustomToast>
            </Provider>

        );
    }
};


export default App;
