// @flow
import * as React from 'react';
import { DeviceEventEmitter, KeyboardAvoidingView, Platform, ScrollView, TextInput, View } from "react-native";
import {AppStyles} from '../../App.style';
import Passcode from '../../components/Passcode';
import {SliderModal} from '../../components/SliderModal';
import {Util} from '../../util';
import OTP from '../../components/OTP';
import {Loader} from '../../components/Loader';
import {useDispatch, useSelector} from 'react-redux';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import type {TopupLoyalityContextType} from './index.type';
import {TopupLoyalityContext} from './index';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import type {ReducerTypes} from '../../redux/redux.reducers';
import Card from '../../components/Card';
import PageContainer from '../../components/PageContainer';
import style from "../topup.cards/cardSelection.style";
import { Button_Icon } from "../../components/Button.Icon";

type Props = {
    height: number,
    setPageName: (pageName: string)=>void,
    onSubmit: (pin: string)=>Promise<any>
};
export const Topup_OTP = (props: Props): * => {
    const topupLoyalityContextState: TopupLoyalityContextType = React.useContext<TopupLoyalityContextType>(TopupLoyalityContext);
    const reduxState: ReducerTypes = useSelector(state => state);
    const passCodeModalRef = React.useRef();
    const {height} = Util.Functions.GetDeviceDimensions();
    const dispatch = useDispatch();
    React.useEffect(() => {
        const eventListener = DeviceEventEmitter.addListener("eventKey", props.onCancel);
        return (() => {
            eventListener.remove();
        });
    }, []);

    const onClose = React.useCallback(() => {
        props.setPageName(null);
    }, []);

    const onConfirm = async (otp) => {
        try {
            const response = await API.API_Calls.Payments.loyaltyPointTopupConfirm({
                walletNum: reduxState.UserDetails.wallets[0].id,
                amount: parseFloat(Util.Functions.MoneyFormatRemove(topupLoyalityContextState.selectedAmt)),
                currency: 'SAR',
                otpToken: topupLoyalityContextState.initiateResult.otpToken,
                otpValue: otp,
                txnRefNumb: topupLoyalityContextState.initiateResult.ref,
            });

            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger', false));
            } else {
                props.setPageName('result');
                // props.onSuccess(parseFloat(Util.Functions.MoneyFormatRemove(topupLoyalityContextState.selectedAmt)));
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
        }
    };

    return (
        <Card>
            <KeyboardAvoidingView enabled behavior={Platform.OS === 'ios' ? 'padding' : null}
                                  keyboardVerticalOffset={Util.Functions.GetDeviceDimensions().height - props.height}>
                <Button_Icon icon={"Cancel"} color={AppStyles.primary_color_3} size={15}
                             style={style.closeButton}
                             onPress={() => TopupCardsContextState.cardManage.setCardPage("addNewCard")} />
                <OTP isPage={false} title={'Verification Code'} autoFocus={true}
                     message={'Enter the verification code you received on your registered mobile'}
                     close={onClose} onSubmit={onConfirm} submitting={false}/>
            </KeyboardAvoidingView>
        </Card>
    );
};
