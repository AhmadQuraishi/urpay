// @flow
import * as React from 'react';
import {View, Keyboard, Modal} from 'react-native';
import Pages_ContactsList from '../../components/Pages.ContactsList';
import {TransferProcess_EnterAmt} from '../../components/TransferProcess/enterAmt';
import {TransferProcess} from '../../components/TransferProcess';

type Props = {};
export const SendMoney = (props: Props) => {
    const [showEnterAmount, setShowEnterAmount] = React.useState(false);
    const selectedContactDetails = React.useRef({id: null, mobile: null});

    React.useEffect(() => {
        //todo clear input field
        // props.navigation.addListener('blur',()=>{
        // })
    }, []);

    const onPageClose = React.useCallback(() => {
        props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
    }, []);

    const onContactSelected = React.useCallback((id, mobile) => {
        selectedContactDetails.current = {id: id, mobile: mobile};
        setShowEnterAmount(true);
    }, []);


    const closeTransferProcess = (isFinished) => {
        setShowEnterAmount(false);
        if (isFinished) {
            props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
        }
    };

    return (
        <>
            <Pages_ContactsList onClose={onPageClose} onContactSelect={onContactSelected}
                                navigation={props.navigation} type={'sendMoney'}/>
            {
                showEnterAmount &&
                <Modal visible={showEnterAmount} transparent={true}>
                    <TransferProcess transferType={'toMobile'}
                                     amount={null}
                                     sendTo={selectedContactDetails.current.mobile}
                                     close={closeTransferProcess}/>
                </Modal>
            }
        </>
    );
};
