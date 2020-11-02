// @flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from "../../components/Passcode";
import {AppHeader} from "../../components/AppHeader";


type Props = {};
export const Login_Passcode = (props: Props) => {

    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise((resolve, reject) => {
            try {
                props.navigation.push('Login_ConfirmPasscode', {...props.route.params, passcode: passcode})
            } catch (e) {
                console.log(e)
                reject();
            }
        })
    }, []);

    const close = () => {
        props.navigation.navigate('Login');
    }
    return (
        <View style={{flex: 1}}>
            <Passcode submitting={false} navigation={props.navigation} close={close}
                      message={'Please enter the value'} onSubmit={onSubmit} route={props.route}
                      title={'Passcode'}/>
        </View>
    );
};
