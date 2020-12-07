// @flow
import * as React from 'react';
import {View, Keyboard, Modal} from 'react-native';
import Pages_SendMoneyContacts from "../../components/Pages.SendMoneyContacts";
import {TransferProcess_EnterAmt} from "../../components/TransferProcess/enterAmt";
import {TransferProcess} from "../../components/TransferProcess";

type Props = {};
export const SendMoney = (props: Props) => {
    const [showEnterAmount, setShowEnterAmount] = React.useState(false);
    const selectedContactDetails = React.useRef({id: null, mobile: null});

    const onPageClose = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const onContactSelected = React.useCallback((id, mobile) => {
        selectedContactDetails.current = {id: id, mobile: mobile};
        setShowEnterAmount(true);
    }, []);


    const closeTransferProcess = (isFinished) => {
        setShowEnterAmount(false);
        props.navigation.goBack();
    }
    return (
        <>
            <Pages_SendMoneyContacts onClose={onPageClose} onContactSelect={onContactSelected}/>
            {
                showEnterAmount &&
                <Modal visible={showEnterAmount} transparent={true}>
                    <TransferProcess transferType={'toWallet'}
                                     amount={null}
                                     sendTo={selectedContactDetails.current.id}
                                     close={closeTransferProcess}/>
                </Modal>
            }
        </>
    );
};