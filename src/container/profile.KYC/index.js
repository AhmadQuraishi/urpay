// @flow
import * as React from 'react';
import API from '../../api';
import Pages_KYC from '../../components/Pages.KYC';
import {useDispatch, useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {Util} from '../../util';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useTranslation} from 'react-i18next';

const Profile_KYC = (props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const {t} = useTranslation();
    React.useEffect(() => {
        const {params} = props.route;
    }, []);

    const onCancel = React.useCallback(() => {
        props.navigation.goBack();
    }, [props.navigation]);

    const onSubmit = React.useCallback((val) => {
        return new Promise(async (resolve) => {
            try {
                const response = await API.API_Calls.Authentication.updateKYC({
                    jobTitle: val.jobTitle,
                    jobCategory: val.jobCategory,
                    incomeRange: val.incomeRange,
                    employer: val.employer,
                    email: val.email,
                    basicIncomeSource: val.basicIncomeSource,
                    additionalIncomeSource: val.additionalIncomeSource,
                    consumerId: reduxState.UserDetails.consumerId,
                });
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    resolve();
                } else {
                    dispatch(SetToast(t('KYC.messages.1'), 'success'));

                }
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                resolve();
                return;
            }
            try {
                await Util.SharedProcess.GetConsumerDetails(reduxState.UserDetails.consumerId);
                resolve();
                onCancel();
            } catch (e) {
                //we are not going to show any error message in case the we are not able to get the consumer details
                resolve();
                onCancel();
            }
        });

    }, []);

    return (
        <Pages_KYC onSubmit={onSubmit} onCancel={onCancel}/>
    );
};

export default Profile_KYC;
