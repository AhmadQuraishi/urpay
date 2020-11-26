// @flow
import * as React from 'react';
import {Animated, Modal, View, ScrollView} from 'react-native';
import {RootReducer} from '../../../App';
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
import {TransferProcess_Passcode} from "./passcode";
import {TransferProcess_SuccessPage} from "./successPage";
import AsyncStorage from "@react-native-community/async-storage";
import {TransferProcess_EnterAmt} from "./enterAmt";
import {enter} from "react-native/Libraries/Utilities/ReactNativeTestTools";


export type TransferProcessPropsType = {
    transferType: 'toWallet' | 'toMobile' | 'toMerchant',
    //id can be terminalID in case of merchant and wallet number in case of consumer
    sendTo: { value1: string, value2: string, id: string },
    amount: number | null,
    close: ()=>void,
};

export type TransferProcessContextTypes = {
    amt: ?number,
    setLoader: (status: boolean)=>void,
    txnDetails: { txnAmt: number, vatAmt: number, feeAmt: number, total: number }

}
export const TransferProcessContext = React.createContext(null);
export const TransferProcess = (props: TransferProcessPropsType): any => {
    const dispatch = useDispatch();
    const [txnDetails, setTxnDetails] = React.useState(null);
    const [enteredAmount, setEnteredAmount] = React.useState(props.amount);
    const [showEnterAmount, setShowEnterAmount] = React.useState(false);
    const [submitting, setSubmitting] = React.useState(false);
    const [showPasscode, setShowPasscode] = React.useState(false);
    const [showSuccess, setShowSuccess] = React.useState(false);


    React.useEffect(() => {
        if (props.amount !== null) {
            setEnteredAmount(props.amount);
            validateTxn(props.amount);
        } else {
            setShowEnterAmount(true);
        }
    }, []);


    const setLoaderStatus = React.useCallback((status: boolean,) => {
        setSubmitting(status);
    }, []);

    const onMoneyEntered = React.useCallback((enteredValue, formattedAmt) => {
        console.log('MONEY: ', formattedAmt);
        setEnteredAmount(formattedAmt)
        validateTxn(formattedAmt);
    }, [txnDetails]);


    const closePasscode = React.useCallback((closeUsingRef: boolean) => {
        setShowPasscode(false);
    }, []);

    const closeConfirmModal = React.useCallback(() => {
        /*check if we got the amount from QR(dynamic QR) if yes, and the user trying to close the confirmation modal
        we have to call parent close to enable the qr code reading again.
        if we got amountDetails === null that means we have to open the enter amount module and then the confirmation module.
        so if the user close the confirmation module we are still in enter amount page so we don't need to enable the qr code reading again.
        */
        if (showEnterAmount === false) {
            props.close();
        } else {
            setEnteredAmount(null);
        }
    }, [enteredAmount]);


    //used when the user slide the confirmation
    const onConfirm = async () => {
        const cred = await Util.Functions.BioAuthentication(Util.Constants.BIO_AUTH_OPTIONS);
        if (cred) {
            await onSubmit(cred.password)
        } else {
            setShowPasscode(true);
        }
        return Promise.reject();
    };


    const validateTxn = async (amount: number | string) => {
        if (props.transferType === 'toMerchant') {
            const consumerId = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_ID);
            try {
                const response = await API.API_Calls.Transfers.walletToMerchantValidation({
                    amt: parseFloat(amount),
                    consumerId: parseInt(consumerId),
                    currency: 'SAR',
                    paymentType: Util.Constants.PAYMENT_TYPES.PAY,
                    targetTerminalId: parseInt(props.sendTo.id),
                })

                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                const txnAmt = amount;
                const txnVat = response.body[0].vatAmt.value;
                const feeCategory = response.body[0].category;
                const feePercentage = response.body[0].percentage;
                const txnFee = response.body[0].feeAmt.value;
                //get total and correct fee amount
                const calculation = Util.Functions.CalculateFees({
                    category: feeCategory,
                    percentage: feePercentage,
                    txnAmt: txnAmt,
                    vatAmt: txnVat,
                    feeAmt: txnFee
                });

                setTxnDetails({
                    txnAmt: Util.Functions.MoneyFormat(txnAmt),
                    vatAmt: Util.Functions.MoneyFormat(txnVat),
                    feeAmt: Util.Functions.MoneyFormat(calculation.fee),
                    total: Util.Functions.MoneyFormat(calculation.total)
                });
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        } else if (props.transferType === 'toWallet') {

        }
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
                const reduxState: ReducerTypes = RootReducer.getState();
                const response = await API.API_Calls.Transfers.walletToMerchantExecution({
                    amt: parseFloat(enteredAmount),
                    currency: Util.Constants.CURRENCY,
                    paymentDescription: '',
                    paymentPurposeCode: '',
                    paymentType: Util.Constants.PAYMENT_TYPES.PAY,
                    sourceWalletNum: reduxState.UserDetails.wallets[0].id,
                    targetTerminalId: parseInt(props.sendTo.id),
                })
                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    setSubmitting(false);
                    return;
                } else {
                    setSubmitting(false);
                    setShowSuccess(true);
                }
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                setSubmitting(false);
            }
        });
    }


    return (
        <TransferProcessContext.Provider
            value={{amt: enteredAmount, setLoader: setLoaderStatus, txnDetails: txnDetails}}>
            {
                //in case the user close this modal we are going to call parent close
                showEnterAmount === true &&
                <TransferProcess_EnterAmt onMoneyEntered={onMoneyEntered} close={props.close}/>
            }
            {
                enteredAmount !== null &&
                <TransferProcess_Confirmation {...props} close={closeConfirmModal}
                                              onConfirm={onConfirm}/>
            }
            {
                showPasscode === true &&
                <TransferProcess_Passcode close={closePasscode} onSubmit={onSubmit}/>
            }
            {
                showSuccess === true &&
                <TransferProcess_SuccessPage close={props.close}/>
            }
            {
                submitting === true && <Loader visible={true}/>
            }

        </TransferProcessContext.Provider>
    )

};
