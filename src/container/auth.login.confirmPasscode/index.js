// @flow
import * as React from 'react';
import {View} from 'react-native';
import Passcode from "../../components/Passcode";


type Props = {};
export const Login_ConfirmPasscode = (props: Props) => {
    const [submitting, setSubmitting] = React.useState(false);

    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise((resolve, reject) => {
            try {
                setSubmitting(true);
                if (passcode !== props.route.params.passcode) {
                    reject();
                    return;
                }
                props.navigation.push('Login_SelectVerificationType', {...props.route.params, passcode: passcode})
                setSubmitting(false);
            } catch (e) {
                console.log(e)
                reject();
                setSubmitting(false);
            }
        })
    }, []);

    const close = () => {
        props.navigation.goBack();
    }
    return (
        <View style={{flex: 1}}>
            <Passcode submitting={submitting} navigation={props.navigation} close={close}
                      message={'Please enter the value'} onSubmit={onSubmit} route={props.route}
                      title={'CONFIRM PASSCODE'}/>
        </View>
    );
};
