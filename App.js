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
import {Provider} from 'react-redux';
import {createStore} from 'redux';
import AsyncStorage from '@react-native-community/async-storage';
import {getDeviceName} from 'react-native-device-info';
import Reducers from './src/redux/redux.reducers';
import CustomToast from "./src/components/customToast";
import MainRoutes from "./src/routes";
import {initializeLang} from "./src/i18next/i18n";
import {ActivityIndicator} from "./src/components/ActivityIndicator";
import {OnStart} from "./src/OnStart";
import {Util} from "./src/util";
import {I18nManager} from "react-native"
import {ComingSoon} from './src/components/ComingSoon';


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
        }

        axios.interceptors.request.use(request => {
            console.log('Starting Request', JSON.stringify(request))
            return request
        })

        axios.interceptors.response.use(response => {
            console.log('Response:', response);
            return response
        })


    }


    async componentDidMount(): * {
        const deviceName = await getDeviceName();
        //set device name globally to be accessed anywhere in the application.
        global.deviceName = deviceName;
        AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.LANG)
            .then(lang => {
                console.log(lang);
                initializeLang(lang || 'en', () => {
                    this.setState({loadedLang: true});

                });
                if(I18nManager.isRTL&&(lang=="en"||lang==null)){
                    console.log("it is working")
                    Util.Functions.ChangeLanguage("EN",false)
                };

            })

    }


    render() {
        if (this.state.loadedLang === false) {
            return <ActivityIndicator/>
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
        )
    }
};


export default App;
