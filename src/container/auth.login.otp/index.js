// @flow
import * as React from 'react';
import {View} from 'react-native';
import OTP from "../../components/OTP";
import {Loader} from "../../components/Loader";
import {Util} from "../../util";

type Props = {};
export const Login_OTP = (props: Props) => {
    const [submitting, setSubmitting] = React.useState(false);
    const onSubmit = React.useCallback((OTP) => {
        return new Promise((resolve, reject) => {
            try {
                //call OTP API
                resolve();
                props.navigation.navigate('Login_Passcode');
            } catch (e) {
                Util.Functions.Logging(e);
                reject('error');
            }
        })
    }, []);

    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    return (
        <View style={{flex: 1}}>
            <OTP navigation={props.navigation} title={'VERIFICATION CODE'}
                 message={'Please enter the code you received on your mobile'} close={goBack} onSubmit={onSubmit}
                 route={props.route}/>
            <Loader visible={submitting}/>
        </View>
    );
};
