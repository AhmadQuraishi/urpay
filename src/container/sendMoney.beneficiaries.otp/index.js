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

type Props = {
    route: {
        params: {
            id: string,
            data: BeneficiaryDataTobeSharedType
        }
    }
};
export const CreateBeneficiary_OTP = (props: Props): * => {
    const [submitting, setSubmitting] = React.useState(false);
    const [forceResend, setForceResend] = React.useState(false);
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const otpRef = React.useRef();

    React.useEffect(() => {
        generateOTP();
    }, []);

    const goBack = () => {
        props.navigation.goBack();
    };


    const generateOTP = async () => {
        try {
            const response = await API.API_Calls.Authentication.generateOTP({
                mobileNumber: reduxState.UserDetails.mobile,
                purpose: Util.Constants.OTP_GENERATION_PURPOSE.CREATE_BENEFICIARY,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
            otpRef.current = response.body.OTPReference;
            API.setHeaderData({otpToken: response.body.OTPToken});
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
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
                if (response.errorCode === "E430057") {
                    setForceResend(true);
                    dispatch(SetToast(t("authentication.messages.16"), "success"));
                } else {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
                }
                setSubmitting(false);
                return;
            }
        } catch (e) {
            console.log(e);
            if (e.errorCode === "E430057") {
                setForceResend(true);
                dispatch(SetToast(t("authentication.messages.16"), "success"));
            } else {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
            }
            setSubmitting(false);
            return;
        }

        try {
            const reqData = props.route.params.data;
            const response = await API.API_Calls.Beneficiaries.createBeneficiary({
                accountHolderName: reqData.fullName,
                bankId: reqData.bankCode,
                iban: reqData.iban,
                nickName: reqData.nickName,
                relationship: reqData.relationship,
                type: reqData.type,
            });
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
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    };


    return (
        <OTP  setForceResend={setForceResend} forceResend={forceResend}
          close={goBack} onSubmit={onSubmit} resendAction={resendOTP} submitting={submitting}/>
    );
};
