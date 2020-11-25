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
import {TransferProcess_Passcode} from "./passcode";


export type TransferProcessPropsType = {
    transferType: 'toWallet' | 'toMobile' | 'toMerchant',
    //id can be terminalID in case of merchant and wallet number in case of consumer
    sendTo: { value1: string, value2: string, id: string },
    amountDetails: { amt: number | null, fee: number, vat: number, total: string },
    close: ()=>void,
};
export type TransferProcessContextTypes = {
    amt: ?number,
    setLoader: (status: boolean)=>void,
    onConfirm: ()=>Promise<any>
}
export const TransferProcessContext = React.createContext(null);
export const TransferProcess = (props: TransferProcessPropsType): any => {
    const reduxState: ReducerTypes = useSelector(state => state);

    //used to show the pop-up containing the txn details
    const [showTransferProcess, setShowTransferProcess] = React.useState(0);

    //used to show loader while submitting the transaction
    const [submitting, setSubmitting] = React.useState(false);

    const [showPasscode, setShowPasscode] = React.useState(false);

    const [amount, setAmount] = React.useState(null);


    React.useEffect(() => {
        if (props.amountDetails !== null) {
            setAmount(props.amountDetails.amt);
            setShowTransferProcess(true);
        }
    }, []);


    const setLoaderStatus = React.useCallback((status: boolean,) => {
        setSubmitting(status);
    }, []);

    const onMoneyEntered = React.useCallback((enteredValue) => {
        setShowTransferProcess(true);
    }, []);

    const closePasscode = React.useCallback((closeUsingRef: boolean) => {

    }, []);


    const closeConfirmModal = React.useCallback(() => {
        /*check if we got the amount from QR(dynamic QR) if yes, and the user trying to close the confirmation modal
        we have to call parent close to enable the qr code reading again.
        if we got amountDetails === null that means we have to open the enter amount module and then the confirmation module.
        so if the user close the confirmation module we are still in enter amount page so we don't need to enable the qr code reading again.
        */
        if (props.amountDetails !== null) {
            props.close();
        } else {
            setShowTransferProcess(false);
        }
    }, []);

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
        <TransferProcessContext.Provider
            value={{amountDetails: props.amountDetails, setLoader: setLoaderStatus, onConfirm: onConfirm}}>
            {
                //in case the user close this modal we are going to call parent close
                props.amountDetails === null &&
                <TransferProcess_EnterAmt/>
            }

            {
                showTransferProcess === true &&
                <TransferProcess_Confirmation {...props} close={closeConfirmModal}
                                              onConfirm={onConfirm}/>
            }
            {
                submitting === true && <Loader visible={true}/>
            }
            {
                showPasscode === true &&
                <TransferProcess_Passcode/>
            }
            {/*{*/}
            {/*    <SliderModal ref={passCodeModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}*/}
            {/*                 heightSizes={[height]} selectedHeightIndex={1} isModal={false}>*/}
            {/*        /!*<Pages_SuccessPage amt={txnDetails.} closeAction={}*!/*/}
            {/*    </SliderModal>*/}
            {/*}*/}

        </TransferProcessContext.Provider>
    )

};
