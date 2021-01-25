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
import CustomToast from './src/components/customToast';
import MainRoutes from './src/routes';
import {initializeLang} from './src/i18next/i18n';
import {ActivityIndicator} from './src/components/ActivityIndicator';
import {OnStart} from './src/OnStart';
import {Util} from './src/util';
import {I18nManager,PanResponder} from 'react-native';
import {ComingSoon} from './src/components/ComingSoon';
import {LOGIN_STATUS, SetLoginStatus} from './src/redux/redux.actions/setLoginStatus';
import {ClearReducer} from './src/redux/redux.actions/clearRedcuers';
import API from './src/api';


export const RootReducer = createStore(Reducers);

type StatesTypes = {
    loadedLang: boolean,
}

class App extends React.Component<{}, StatesTypes> {
    constructor(props) {
        super(props);
        this.timeRef = React.createRef(3000);
        this.panResponder = React.useRef(PanResponder.create({
            onStartShouldSetPanResponderCapture: () => {
                // console.log('user starts touch');
                this.resetInactivityTimeout()
            },
        }))
        this.state = {
            isLoggedIn: null,
            loadedLang: false,
            inactive:true,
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
                // await AsyncStorage.clear();
                // await AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.SHOW_TOUR, 'false');
                // await Util.Functions.ResetBio();
                // RootReducer.dispatch(ClearReducer());
                // API.clearHeaderData();
                // RootReducer.dispatch(SetLoginStatus(LOGIN_STATUS.DEVICE_NOT_REGISTERED));

                return Promise.reject(error);
            } else {
                return Promise.reject(error);
            }
        });


    }


    async componentDidMount(): * {
        console.log("fgdsnvndlcnzncKNClnKACNKNCLnNS");
        const deviceName = await getDeviceName();
        //set device name globally to be accessed anywhere in the application.
        global.deviceName = deviceName;
        this._PanResponder =PanResponder.create({
            onStartShouldSetPanResponderCapture:()=>{
                console.log("inside Penner");
                clearTimeout(this.timeout)
                this.setState((state)=>{
                    if(state.inactive==false)return null
                    return ( {inactive: false})
                })
                this.timeout= setTimeout(()=>{
                    console.log("heIsOUT");
                    this.setState({inactive: true})

                },10000)
                return false
            }
        })
        AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.LANG)
            .then(lang => {
                console.log(lang);
                initializeLang(lang || 'en', () => {
                    this.setState({loadedLang: true});

                });
                if (I18nManager.isRTL && (lang == 'en' || lang == null)) {
                    console.log('it is working');
                    Util.Functions.ChangeLanguage('EN', false);
                }

            });



    }


     resetInactivityTimeout = () => {
        clearTimeout(this.timeRef.current)
         this.timeRef.current = setTimeout(() => {
            // action after user has been detected idle
        }, timeForInactivityInSecond * 1000)
    }



    componentWillUnmount(): * {
        clearTimeout(this.timeout)
    }

    render() {
        if (this.state.loadedLang === false) {
            return <ActivityIndicator/>;
        }
        return (
            <Provider store={RootReducer} {...this.panResponder.panHandlers}>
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
