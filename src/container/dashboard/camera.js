// @flow
import * as React from 'react';
import {Modal, View} from 'react-native';
import {Util} from '../../util';
import {useDispatch} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Pages_ScanQR} from '../../components/Pages.scanQR';
import {QRModal} from '../../components/QRModal';
import {TransferProcess} from '../../components/TransferProcess';
import type {QRType} from '../../util/types';
import {AppHeader} from '../../components/AppHeader';
import {useNavigation} from '@react-navigation/core';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import {useTranslation} from 'react-i18next';


type Props = {};
export const Dashboard_Camera = (props: Props): * => {
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const navigation = useNavigation();
    const [showQR, setShowQR] = React.useState(false);
    const [enableQRScanning, setEnableQRScanning] = React.useState(true);
    const [txnDetails, setTxnDetails] = React.useState<null | QRType>(null);

    React.useEffect(() => {
        // dispatch(SetIsTabsShowing(false));
        // return(()=>{
        //     dispatch(SetIsTabsShowing(true));
        // })
    }, []);

    const showQRToggle = React.useCallback(() => {
        setShowQR(!showQR);
    }, [showQR]);

    /**
     * QR code scanned and we get the code. we are going to stop scanning until we validate the code
     * @type {function(*=): void}
     */
    const QRCodeScanned = React.useCallback((code) => {
        //read QR DATA
        //close my qr code in case its open
        setShowQR(false);
        setEnableQRScanning(false);
        const result = Util.Functions.GetDataFromQR(code);
        console.log('RESU: ', result);
        if (result) {
            setTxnDetails(result);
        } else {
            dispatch(SetToast(t('general.messages.6'), 'warning'));
            setEnableQRScanning(true);
        }
    }, []);

    /**
     * Close transfer pop-up that appear when we scan the QR code
     * @type {function(): void}
     */
    const closeTransferModal = React.useCallback((isSuccess) => {
        setEnableQRScanning(true);
        if (isSuccess === true) {
            setTxnDetails(null);
            navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
        } else {
            setTxnDetails(null);
        }
    }, []);

    const getQRType = () => {
        if (txnDetails.PointofInitiationMethod === '12') {
            return ('dynamic');
        } else {
            return ('static');
        }
    };

    const goBack = () => {
        setEnableQRScanning(true);
        navigation.goBack();
    };

    return (

        <Pages_ScanQR style={{flex: 1}} showQRCode={showQRToggle} scannedQRCode={QRCodeScanned}
                      enableQRScanning={enableQRScanning}>
            <AppHeader leftIcon={{icon: 'Back', action: goBack}}
                       style={{position: 'absolute', top: 0, backgroundColor: 'transparent'}}/>
            {
                showQR &&
                <Modal visible={true} transparent={true}>
                    <QRModal close={showQRToggle}/>
                </Modal>
            }
            {
                txnDetails !== null &&
                <TransferProcess transferType={txnDetails.to === 'merchant' ? 'toMerchant' : 'toWallet'}
                                 amount={txnDetails.PointofInitiationMethod === '12' ? parseFloat(txnDetails.transAmount) : null}
                                 sendTo={txnDetails.to === 'merchant' ? txnDetails.additionalData.TerminalLabel : txnDetails?.templateContent?.SAQRid}
                                 close={closeTransferModal} qrType={txnDetails.to === 'merchant' ? getQRType() : null}/>
            }
        </Pages_ScanQR>

    );
};
