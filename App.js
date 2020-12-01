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
import Reducers from './src/redux/redux.reducers';
import CustomToast from "./src/components/customToast";
import MainRoutes from "./src/routes";
import {initializeLang} from "./src/i18next/i18n";
import {ActivityIndicator} from "./src/components/ActivityIndicator";
import {Dashboard} from "./src/container/dashboard";
import {Pages_DateSelection} from "./src/components/Pages.DateSelection";


export const RootReducer = createStore(Reducers);

type StatesTypes = {
    isLoggedIn: null | boolean,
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
            console.log('Response:', response)
            return response
        })

    }


    async componentDidMount(): * {
        AsyncStorage.getItem('lng')
            .then(lang => {
                initializeLang(lang || 'en', () => {
                    this.setState({loadedLang: true});
                });
            })

    }


    render() {
        const {isLoggedIn} = this.state;
        if (this.state.loadedLang === false) {
            return <ActivityIndicator/>
        }
        return (
            <Provider store={RootReducer}>
                <CustomToast isParent={true}>
                    <MainRoutes/>
                </CustomToast>
            </Provider>
        )
    }
};


export default App;
