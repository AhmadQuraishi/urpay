/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 * @flow strict-local
 */
import 'react-native-gesture-handler';
import React from 'react';
import { Platform, View,Text} from 'react-native';
import {createStackNavigator} from '@react-navigation/stack';
import {NavigationContainer} from '@react-navigation/native';
import AppStyles from './src/App.style';
import PublicNavigation from "./src/variables/routes.public";
import PrivateNavigation from "./src/variables/routes.private";

const Stack = createStackNavigator();

type AppStates = {
  isLoggedIn: boolean,
};

class App extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoggedIn: true
        }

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
            <>
                <NavigationContainer>
                    {
                        isLoggedIn ? this.navigationType('dynamic') :
                            <PublicNavigation initialRouteName={'Tour'}/>
                    }
                </NavigationContainer>
            </>
        )
    }
};


export default App;
