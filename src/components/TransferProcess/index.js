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
    //contain the txn details after we call validate request
    const [txnDetails, setTxnDetails] = React.useState(null);
    //used to show loader while submitting the transaction
    const [submitting, setSubmitting] = React.useState(false);
    const modalRef: any = React.useRef();
    const {height, width} = React.useRef(Util.Functions.GetDeviceDimensions()).current;

    React.useEffect(() => {
        if (props.amountDetails !== null) {
            setShowTransferProcess(1);
        }
    }, []);


    /**
     * close transfer Modal
     * @type {function(): void}
     */
    const onModalClose = React.useCallback(() => {
        modalRef.current.onClose();
    }, []);

    const onMoneyEntered = React.useCallback((enteredValue) => {
        setShowTransferProcess(1);
    }, []);

    const onConfirm = React.useCallback(() => {
        return new Promise((resolve, reject) => {
            try {

            } catch (e) {

            }
        });
    }, []);

    const onLayout = ({nativeEvent})=>{
        console.log(nativeEvent);
    }

    return (
        <>
            {
                props.amountDetails === null &&
                <Pages_TopUp showAccountInfo={false} action={onMoneyEntered} closeAction={props.close}/>
            }

            <SliderModal ref={modalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                         heightSizes={[680]} selectedHeightIndex={showTransferProcess}>

                <ScrollView>
                    <View onLayout={onLayout} style={{width: width}}>
                        <TransferProcess_Confirmation {...props} close={onModalClose} onConfirm={onConfirm}/>
                    </View>
                </ScrollView>
                {
                    submitting && <Loader visible={true}/>
                }
            </SliderModal>
        </>
    )

};
