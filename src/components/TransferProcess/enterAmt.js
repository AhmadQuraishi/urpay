// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppStyles} from '../../App.style';
import Pages_EnterAmt from '../Pages.EnterAmount';
import {SliderModal} from '../SliderModal';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {LOGIN_STATUS} from '../../redux/redux.actions/setLoginStatus';
import type {TransferProcessContextTypes, TransferProcessType} from './index';
import {TransferProcessContext} from './index';
import {useTranslation} from 'react-i18next';
import type {EnterAmountActionType} from '../Pages.EnterAmount';


type Props = {
    close: ()=>void,
    txnType: TransferProcessType,
    onMoneyEntered: EnterAmountActionType,
    showIncludeFeesSwitch: boolean,
    headerTitle: string,

};
export const TransferProcess_EnterAmt = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const TransferProcess: TransferProcessContextTypes = React.useContext(TransferProcessContext);
    const topUpModalRef = React.useRef();
    const {t} = useTranslation();
    const {height} = Util.Functions.GetDeviceDimensions();

    const closeTopUpModal = React.useCallback(() => {
        topUpModalRef.current.onClose();
    }, []);

    /*
    used to get txn type. used in enter amount to get txn consumed limit
     */
    const getTxnType = () => {
        switch (props.txnType) {
            case 'toMobile':
                return Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE;
            case 'toMerchant':
                return Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR;
            case 'toWallet':
                return Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET;
            case 'requestMoney':
                return Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST;
            case 'toBeneficiary':
                return Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE;
            case 'internationalBenef':
                return Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM;
            default:
                return Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY;
        }
    };


    return (
        <SliderModal ref={topUpModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                     heightSizes={[height]} selectedHeightIndex={1} isModal={false} >

            <Pages_EnterAmt headerTitle={props.headerTitle} txnType={getTxnType()}
                            message={TransferProcess.notURPayCustomer ? t('transfer.messages.2') : null}
                            showAccountInfo={true} amount2Currency={TransferProcess.moneyGramDetails?.currency}
                            action={props.onMoneyEntered} disableButton={TransferProcess.sendToDetails === null}
                            showIncludeFeesToggle={props.showIncludeFeesSwitch}
                            closeAction={closeTopUpModal}
                            exchangeRate={TransferProcess.moneyGramDetails?._exchangeRate}/>
        </SliderModal>
    );
};
