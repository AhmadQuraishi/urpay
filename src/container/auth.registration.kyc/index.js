// @flow
import * as React from 'react';
import {View} from 'react-native';
import Pages_KYC from '../../components/Pages.KYC';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';
import PageContainer from '../../components/PageContainer';
import {useDispatch, useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';

type Props = {};
export const Registration_KYC = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();

    const onCancel = async () => {
        const isBioSupported = await Util.Functions.IsDeviceSupportBio();
        if (isBioSupported) {
            props.navigation.reset({index: 0, routes: [{name: 'Auth_EnableBio'}]});
        } else {
            props.navigation.reset({index: 0, routes: [{name: 'Auth_EnableNotification'}]});
        }
    };

    const onSubmit = (val) => {
        return new Promise(async (resolve) => {
            try {
                const response = await API.API_Calls.Authentication.updateKYC({
                    jobCategory: val.jobCategory,
                    incomeRange: val.incomeRange,
                    email: val.email,
                    consumerId: reduxState.UserDetails.consumerId,
                });
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    resolve();
                } else {
                    dispatch(SetToast(t('KYC.messages.1'), 'success'));
                    resolve();
                }
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                resolve();
                return;
            }
            try {
                await Util.SharedProcess.GetConsumerDetails(reduxState.UserDetails.consumerId,true);
                resolve();
                onCancel();
            } catch (e) {
                //we are not going to show any error message in case the we are not able to get the consumer details
                resolve();
                onCancel();
            }
        });
    };


    return (
        <PageContainer withPadding={false}>
            <Pages_KYC onSubmit={onSubmit} onCancel={onCancel} cancelLabel={t('general.skip')}/>
        </PageContainer>
    );
};
