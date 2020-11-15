// @flow
import * as React from 'react';
import {View} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import Passcode from "../../components/Passcode";
import {useNavigation} from "@react-navigation/core";
import API from "../../api";
import {SetToast} from "../../redux/redux.actions/setToast";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux/redux.actions/setLoginStatus";
import {useDispatch} from "react-redux";


type Props = {
    close: ()=>void,
};
export const Login_WithCamera_Passcode = (props: Props) => {
    const [submitting, setSubmitting] = React.useState(false);
    const dispatch = useDispatch();
    const navigation = useNavigation();

    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise(async (resolve, reject) => {
            try {
                setSubmitting(true);
                const response = await API.API_Calls.Authentication.login({passCode: passcode});

                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                } else {
                    setSubmitting(false);
                    dispatch(SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN));
                }
            } catch (e) {
                setSubmitting(false);
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        })
    }, []);

    const close = () => {
        props.close();
    }
    return (
        <View style={{flex: 1}}>
            <Passcode submitting={submitting} navigation={{}} close={close}
                      message={'Please enter the value'} onSubmit={onSubmit} route={{}}
                      title={'Passcode'}/>
        </View>
    );
};
