// @flow
import * as React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {Loader} from '../../components/Loader';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useNavigation} from '@react-navigation/core';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import {PublicRoutes} from '../../routes/RoutesList';


type Props = {
    close: ()=>void,
};
export const Login_ChangeMobile_AbsherVerification = (props: Props) => {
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
        const consumerId: string = reduxState.LoginProcessStatues.poiNumber;
        try {
            const response = await API.API_Calls.Authentication.initiateAbsherChangeMobile({
                consumerId: consumerId,
                newMobile: reduxState.LoginProcessStatues.mobile,
            });

            // response.body.
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                props.close();
                return;
            } else {
                //store values in redux state
                if (response.body.status === API.CONSTANTS.INITIATE_ABSHER_RES_STATUS.CONFIRMATION_PENDING) {
                    dispatch(SetLoginProcessDataAction({
                        absherOTPRef: response.body.otpReference,
                    }));
                    API.setHeaderData({otpToken: response.body.otpToken});
                    navigation.push(PublicRoutes.AUTHENTICATION.LOGIN_CHANGE_MOBILE_ABSHER_VERIFICATION_OTP, {onClose: props.close});

                    //close will stop the loader
                    props.close();
                } else {
                    dispatch(SetToast('Something wrong', 'danger'));
                    //close will stop the loader
                    props.close();
                }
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
