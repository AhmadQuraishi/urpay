// @flow
import * as React from 'react';
import {View, Modal} from 'react-native';
import API from '../../api';
import OTP from '../../components/OTP';
import {useTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {SliderModal} from '../../components/SliderModal';
import {Util} from '../../util';


type Props = {
    navigation: any,
};
export const Login_ChangeMobile_AbsherVerification_OTP = (props: Props): * => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    const [submitting, setSubmitting] = React.useState(false);

    const close = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const onSubmit = React.useCallback(async (otp: string) => {
        try {
            setSubmitting(true);
            const response = await API.API_Calls.Authentication.confirmAbsherChangeMobile({
                otpReference: reduxState.LoginProcessStatues.absherOTPRef,
                otpValue: otp,
                newMobileNumber: reduxState.LoginProcessStatues.mobile,
            });
            if (response.withError === true) {
                setSubmitting(false);
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            } else {
                if (response.body.status === API.CONSTANTS.CONFIRM_ABSHER_RES_STATUS.SUCCESS) {
                    setSubmitting(false);
                    console.log('----> ROUTE PARAMS', props.route.params);
                    props.route.params.onClose(true);
                } else {
                    setSubmitting(false);
                    dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'), e);
                }
            }
        } catch (e) {
            setSubmitting(false);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'), e);
        }
    }, []);
    return (
        <SliderModal heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}
                     visible={true} animationType={'slide'} isModal={false}>
            <View style={{flex: 1}}>
                <OTP close={close} onSubmit={onSubmit} title={t('authentication.absherVerification')}
                     message={t('authentication.messages.3')} submitting={submitting}/>
            </View>
        </SliderModal>
    );
};
