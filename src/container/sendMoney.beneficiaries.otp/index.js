// @flow
import * as React from 'react';
import {View} from 'react-native';
import API from '../../api';
import OTP from '../../components/OTP';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from '../../util';
import {SetToast} from '../../redux/redux.actions/setToast';
import {PrivateRoutes} from '../../routes/RoutesList';
import type {BeneficiaryDataTobeSharedType} from '../sendMoney.beneficiaries.create/local.otherBanks';
import {Loader} from '../../components/Loader';
import {useTranslation} from 'react-i18next';

type Props = {
    route: {
        params: {
            id: string,
            otpRef: string,
            data: BeneficiaryDataTobeSharedType
        }
    }
};
export const CreateBeneficiary_OTP = (props: Props): * => {
    const {t} = useTranslation();
    const [submitting, setSubmitting] = React.useState(false);
    const [forceResend, setForceResend] = React.useState(false);
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const otpRef = React.useRef(props.route.params.otpRef);
    const otpSendCounter = React.useRef(1);

    React.useEffect(() => {
    }, []);

    const goBack = () => {
        props.navigation.goBack();
    };


    const resendOTP = async () => {
        try {
            setSubmitting(true);
            const response = await API.API_Calls.Authentication.resendOTP({
                mobileNumber: reduxState.UserDetails.mobile,
                purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
                otpRef: otpRef.current,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
            API.setHeaderData({otpToken: response.body.OTPToken});
            dispatch(SetToast('OTP has been resent successfully', 'success'));
            setSubmitting(false);
        } catch (e) {
            setSubmitting(false);
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    };

    const onSubmit = async (otp: string) => {
        try {
            setSubmitting(true);
            const response = await API.API_Calls.Authentication.validateOTP({
                otp: otp,
                otpRef: otpRef.current,
                mobileNumber: reduxState.UserDetails.mobile,
                purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
            });
            if (response.withError === true) {
                if (response.errorCode === 'E430057') {
                    setForceResend(true);
                    dispatch(SetToast(t('authentication.messages.16'), 'success'));
                } else {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                }
                setSubmitting(false);
                return Promise.reject();
            }
            API.setHeaderData({otpToken: response.body.otpToken});
        } catch (e) {
            console.log(e);
            if (e.errorCode === 'E430057') {
                setForceResend(true);
                dispatch(SetToast(t('authentication.messages.16'), 'success'));
            } else {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
            setSubmitting(false);
            return Promise.reject();
        }

        try {
            const txnType = props.route.params.type;
            const reqData = props.route.params.data;

            let response;
            if (txnType === 'moneygram') {
                response = await API.API_Calls.Beneficiaries.createBeneficiary(reqData);
            } else {
                response = await API.API_Calls.Beneficiaries.createBeneficiary({
                    accountHolderName: reqData.fullName,
                    bankId: reqData.bankCode,
                    iban: reqData.iban,
                    nickName: reqData.nickName,
                    relationship: reqData.relationship,
                    otherRelationship: reqData.otherRelationship ? reqData.otherRelationship : undefined,
                    type: reqData.type,
                });
            }
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                setSubmitting(false);
            }
            setSubmitting(false);
            props.navigation.push(PrivateRoutes.DASHBOARD.SEND_MONEY_ADD_BENEFICIARY_CONFIRM_SUCCESS, {
                id: response.body.id,
                data: props.route.params.data,
            });
        } catch (e) {
            setSubmitting(false);
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    };


    return (
        <>
            <OTP setForceResend={setForceResend} forceResend={forceResend}
                 close={goBack} onSubmit={onSubmit} resendAction={resendOTP} submitting={submitting}/>
        </>
    );
};
