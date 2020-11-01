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
import Reducers from './src/redux.reducers';
import CustomToast from "./src/components/customToast";
import MainRoutes from "./src/routes";
import OTP from "./src/components/OTP";
import Passcode from "./src/components/Passcode";
import {IDVerification} from "./src/container/idVerification";


const RootReducer = createStore(Reducers);

type StatesTypes = {
    isLoggedIn: null | boolean,
}

class App extends React.Component<{}, StatesTypes> {
    constructor(props) {
        super(props);
        this.state = {
            isLoggedIn: null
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

    }


    render() {
        const {isLoggedIn} = this.state;
        return (
            <IDVerification close={() => {
            }} pageHeaderText={'Please verify your ID using one of below options'}/>
        )
        return (
            <Provider store={RootReducer}>
                <CustomToast>
                    <MainRoutes/>
                </CustomToast>
            </Provider>
        )
    }
};


export default App;
