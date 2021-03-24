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
import i18n from '../../i18next/i18n';
import AsyncStorage from '@react-native-community/async-storage';


type Props = {
    navigation: any,
};
export const Registration_AbsherVerification_OTP = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const [showModel, setShowModel] = React.useState(true);
    const reduxState: ReducerTypes = useSelector(state => state);
    const [submitting, setSubmitting] = React.useState(false);
    const otpCounter = React.useRef(0);
    const close = React.useCallback(() => {

        props.navigation.goBack();

    }, []);

    const onSubmit = React.useCallback(async (otp: string) => {
        try {
            setSubmitting(true);
            const response = await API.API_Calls.Authentication.confirmAbsherConsumerVerification({
                otpValue: otp,
                otpEcho: reduxState.LoginProcessStatues.absherOTPEcho,
                otpReference: reduxState.LoginProcessStatues.absherOTPRef,
                consumerId: reduxState.UserDetails.consumerId,
            });
            if (response.withError === true) {
                setSubmitting(false);
                console.log('here it is in ', otpCounter.current);
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                if (otpCounter.current < 2) {
                    console.log('here it is');
                    otpCounter.current = otpCounter.current + 1;
                } else {
                    onValidationField();
                }
                return;
            } else {
                setSubmitting(false);
                setShowModel(false);
                props.route.params.onClose(true);
            }
        } catch (e) {
            setSubmitting(false);
            if (otpCounter.current < 2) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'), e);
                otpCounter.current = otpCounter.current + 1;
            } else {
                onValidationField();

            }
        }
    }, []);

    const onValidationField = () => {
        setTimeout(() => {
            Util.Functions.Alert('Exceeded The limit', 'you have exceeded the OTP Limit but do not worry you will be moved to yqeen', '33', 'ok', false, async (id, isSuccess) => {
                if (isSuccess) {
                    close();
                    props.route.params.onClose(false, true);
                }
            });
        }, 200);
    };
    return (
        <SliderModal heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}
                     visible={showModel} animationType={'slide'} isModal={false}>
            <View style={{flex: 1}}>
                <OTP close={close} onSubmit={onSubmit} title={t('authentication.absherVerification')}
                     message={t('authentication.messages.3')} submitting={submitting}/>
            </View>
        </SliderModal>
    );
};
