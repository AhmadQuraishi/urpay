// @flow
import * as React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {Loader} from '../../components/Loader';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useNavigation} from '@react-navigation/core';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';


type Props = {
    close: ()=>void,
};
export const Registration_AbsherVerification = (props: Props) => {
    const dispatch: any = useDispatch();
    const navigation = useNavigation();
    const reduxState: ReducerTypes = useSelector(state => state);

    React.useEffect(() => {
        initiateRequest();

        return (() => {
            props.close();
        });
    }, []);

    const initiateRequest = async () => {
        const consumerId: string = reduxState.UserDetails.consumerId;
        try {
            const response = await API.API_Calls.Authentication.initiateAbsherConsumerVerification({consumerId: consumerId});
            // response.body.
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                props.close();
                return;
            } else {
                //store values in redux state
                dispatch(SetLoginProcessDataAction({
                    absherOTPEcho: response.body.otpEcho,
                    absherOTPRef: response.body.otpReference,
                }));
                API.setHeaderData({otpToken: response.body.otpToken});
                navigation.push('Registration_AbsherVerification_OTP', {onClose: props.close});
                props.close();
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'), e);
            props.close();
        }
    };

    return (
        <Loader visible={true}/>
    );
};
