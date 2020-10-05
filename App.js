/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */
import 'react-native-gesture-handler';
import React from 'react';
import {Platform} from 'react-native';
import axios from 'axios';
import {NavigationContainer} from '@react-navigation/native';
import {Provider} from 'react-redux';
import {createStore} from 'redux';
import Reducers from './src/redux.reducers';
import PublicNavigation from "./src/variables/routes.public";
import PrivateNavigation from "./src/variables/routes.private";
import CustomToast from "./src/components/customToast";


const RootReducer = createStore(Reducers);

class App extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoggedIn: false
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


    /**
     * render navigation based on OS or based on specific type
     * we can show navigation as tab or drawer
     * @param type
     * @returns {JSX.Element}
     */
    navigationType = (type: 'dynamic' | 'tab' | 'drawer') => {
        if ((type === 'dynamic' && Platform.OS === 'ios') || type === 'tab') {
            return (
                <PrivateNavigation type={'tab'}/>
            )
        } else {
            return (
                <PrivateNavigation type={'drawer'}/>
            )
        }
    }

    render() {
        const {isLoggedIn} = this.state;
        return (
            <Provider store={RootReducer}>
                <CustomToast>
                    <NavigationContainer>
                        {
                            isLoggedIn ? this.navigationType('drawer') :
                                <PublicNavigation initialRouteName={'Tour'}/>
                        }
                    </NavigationContainer>
                </CustomToast>
            </Provider>
        )
    }
};


export default App;
