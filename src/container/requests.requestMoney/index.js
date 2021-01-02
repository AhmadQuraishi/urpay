// @flow
import * as React from 'react';
import {View, Keyboard, Modal} from 'react-native';
import API from '../../api';
import Pages_ContactsList from '../../components/Pages.ContactsList';
import {TransferProcess_EnterAmt} from '../../components/TransferProcess/enterAmt';
import {TransferProcess} from '../../components/TransferProcess';
import {useDispatch} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Loader} from '../../components/Loader';

type Props = {};
export const RequestMoney = (props: Props) => {
    const dispatch = useDispatch();
    const [showLoader, setShowLoader] = React.useState(false);
    const [showEnterAmount, setShowEnterAmount] = React.useState(false);
    const selectedContactDetails = React.useRef({id: null, mobile: null});

    const onPageClose = React.useCallback(() => {
        props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
    }, []);

    const onContactSelected = React.useCallback(async (id, mobile) => {
        try {
            setShowLoader(true);
            const response = await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({mobile: `+966${mobile.substring(1)}`});
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                setShowLoader(false);
            } else {
                selectedContactDetails.current = {id: id, mobile: mobile};
                setShowLoader(false);
                setShowEnterAmount(true);
            }
        } catch (e) {
            setShowLoader(false);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }

    }, []);


    const closeTransferProcess = (isFinished) => {
        setShowEnterAmount(false);
        if (isFinished) {
            props.navigation.goBack();
        }
    };
    return (
        <>
            <Pages_ContactsList onClose={onPageClose} onContactSelect={onContactSelected}
                                navigation={props.navigation} type={'requestMoney'}/>
            {
                showEnterAmount &&
                <Modal visible={showEnterAmount} transparent={true}>
                    <TransferProcess transferType={'requestMoney'}
                                     amount={null}
                                     sendTo={selectedContactDetails.current.mobile}
                                     close={closeTransferProcess}/>
                </Modal>
            }
            <Loader visible={showLoader}/>
        </>
    );
};
