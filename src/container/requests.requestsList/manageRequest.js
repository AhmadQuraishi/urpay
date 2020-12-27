// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import API from '../../api';
import {SliderModal} from '../../components/SliderModal';
import {AppStyles} from '../../App.style';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import style from '../transactions.list/style';
import Text from '../../components/Text';
import Icon from '../../components/Icons';

type Props = {
    id: string,
    type: 'approve' | 'reject',
    onClose: ()=>void,
};
export const ManageRequest = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();

    const onApprove = React.useCallback(async () => {
        try {
            const response = await API.API_Calls.MoneyRequest.moneyRequestUpdate({
                moneyRequestId: props.id,
                moneyRequestUpdateDetails: {
                    action: API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.APPROVE,
                    sourceWalletNumber: reduxState.UserDetails.wallets[0].id,
                    receiverComments: '',
                },
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    }, []);


    const onReject = React.useCallback(async() => {
        try {
            const response = await API.API_Calls.MoneyRequest.moneyRequestUpdate({
                moneyRequestId: props.id,
                moneyRequestUpdateDetails: {
                    action: API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.REJECT,
                    sourceWalletNumber: reduxState.UserDetails.wallets[0].id,
                    receiverComments: '',
                },
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    }, []);

    return (
        <SliderModal onClose={props.onClose} isModal={true} showClose={true} bgColor={AppStyles.base_color_10}
                     heightSizes={[300]} selectedHeightIndex={1} title={'Approve'}>

        </SliderModal>
    );
};
