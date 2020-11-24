// @flow
import * as React from 'react';
import {Animated, Modal, View, ScrollView} from 'react-native';
import API from '../../api';
import {AppStyles} from "../../App.style";
import {Loader} from "../Loader";
import {SliderModal} from "../SliderModal";
import Pages_TopUp from "../Pages.TopupEnterAmount";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {useDispatch, useSelector} from "react-redux";
import {Util} from "../../util";
import {TransferProcess_Confirmation} from "./confirmation";
import {SetToast} from "../../redux/redux.actions/setToast";
import Passcode from "../Passcode";
import {Pages_SuccessPage} from "../Pages.SuccessPage";


export type TransferProcessPropsType = {
    transferType: 'toWallet' | 'toMobile' | 'toMerchant',
    //id can be terminalID in case of merchant and wallet number in case of consumer
    sendTo: { value1: string, value2: string, id: string },
    amountDetails: { amt: number | null, fee: number, vat: number, total: string },
    close: ()=>void,
};

export const TransferProcess = (props: TransferProcessPropsType): any => {
    const reduxState: ReducerTypes = useSelector(state => state);

    //used to show the pop-up containing the txn details
    const [showTransferProcess, setShowTransferProcess] = React.useState(0);


    //used to show loader while submitting the transaction
    const [submitting, setSubmitting] = React.useState(false);

    const [showPasscode, setShowPasscode] = React.useState(false);

    const confirmModalRef: any = React.useRef();
    const passCodeModalRef = React.useRef();
    const passCodeRef = React.useRef();
    const topUpModalRef = React.useRef();
    const {height, width} = React.useRef(Util.Functions.GetDeviceDimensions()).current;

    React.useEffect(() => {
        if (props.amountDetails !== null) {
            setShowTransferProcess(1);
        }
    }, []);


    const onMoneyEntered = React.useCallback((enteredValue) => {
        setShowTransferProcess(1);
    }, []);

    const closePasscode = React.useCallback((closeUsingRef: boolean) => {
        if (closeUsingRef === true) {
            passCodeModalRef.current.onClose();
        } else {
            setShowPasscode(false);
        }
    }, []);

    const closeTopUpModal = React.useCallback(() => {
        topUpModalRef.current.onClose();
    }, []);

    const closeConfirmModal = React.useCallback((closeUsingRef: boolean) => {
        if (closeUsingRef === true) {
            confirmModalRef.current.onClose();
        } else {
            //check if null. that mean topup modal is open
            if (props.amountDetails === null) {
                setShowTransferProcess(0);
            } else {
                props.close();
            }
        }
    }, [props.amountDetails]);

    //used when the user slide the confirmation
    const onConfirm = React.useCallback(async () => {
        const cred = await Util.Functions.BioAuthentication(Util.Constants.BIO_AUTH_OPTIONS);
        if (cred) {
            onSubmit(cred.password)
        } else {
            setShowPasscode(true);
        }
        return Promise.reject();
    }, []);

    const onLayout = ({nativeEvent}) => {
        console.log(nativeEvent);
    }


    //submit transaction
    const onSubmit = async (password: string) => {
        return new Promise(async (resolve, reject) => {
            try {
                setSubmitting(true);
                const result = await Util.SharedProcess.LoginProcess({passcode: password});
                setShowPasscode(false);
            } catch (e) {
                setSubmitting(false);
                Util.Functions.Logging(e, "error");
                reject();
                return;
            }

            try {
                const response = await API.API_Calls.Transfers.walletToMerchantExecution({
                    amt: parseFloat(props.amountDetails.amt),
                    currency: Util.Constants.CURRENCY,
                    paymentDescription: '',
                    paymentPurposeCode: '',
                    paymentType: Util.Constants.PAYMENT_TYPES.PAY,
                    sourceWalletNum: reduxState.UserDetails.wallets[0].id,
                    targetTerminalId: parseInt(props.sendTo.id),
                })
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
            } catch (e) {
                console.log(e);
            }
        });
    }


    return (
        <>
            {
                //in case the user close this modal we are going to call parent close
                props.amountDetails === null &&
                <TransferProcess_EnterAmt/>
            }

            {/*in case the user close this modal we have to check if topup modal is open or not if No(closed) then we are going
            to call parent close if yes(open) then we are going to call local close*/}
            <SliderModal ref={confirmModalRef} onClose={closeConfirmModal} bgColor={AppStyles.body_bg_color_5}
                         heightSizes={[680]} selectedHeightIndex={showTransferProcess} isModal={false}>
                <ScrollView>
                    <View onLayout={onLayout} style={{width: width}}>
                        <TransferProcess_Confirmation {...props} close={closeConfirmModal.bind(this, true)}
                                                      onConfirm={onConfirm}/>
                    </View>
                </ScrollView>
            </SliderModal>
            {
                submitting && <Loader visible={true}/>
            }
            {
                showPasscode &&
                <SliderModal ref={passCodeModalRef} onClose={closePasscode} bgColor={AppStyles.body_bg_color_5}
                             heightSizes={[height]} selectedHeightIndex={1} isModal={false}>
                    <Passcode submitting={submitting} close={closePasscode.bind(this, true)} message={'Enter Your Code'}
                              onSubmit={onSubmit}
                              title={'Please Enter'} otpRef={passCodeRef}/>
                </SliderModal>
            }
            {
                <SliderModal ref={passCodeModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                             heightSizes={[height]} selectedHeightIndex={1} isModal={false}>
                    <Pages_SuccessPage amt={txnDetails.} closeAction={}
                </SliderModal>
            }

        </>
    )

};
