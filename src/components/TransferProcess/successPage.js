// @flow
import * as React from 'react';
import {View} from 'react-native';
import {SliderModal} from '../SliderModal';
import {AppStyles} from '../../App.style';
import type {TransferProcessContextTypes} from './index';
import {TransferProcessContext} from './index';
import {Util} from '../../util';
import {Pages_SuccessPage} from '../Pages.SuccessPage';
import {useTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import Button from '../Button';


type Props = {
    close: ()=>void,
    transferType: 'toWallet' | 'toMobile' | 'toMerchant' | 'toBeneficiary' | 'requestMoney',
};
export const TransferProcess_SuccessPage = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const passCodeModalRef = React.useRef();
    const TransferProcess: TransferProcessContextTypes = React.useContext(TransferProcessContext);
    const {height} = Util.Functions.GetDeviceDimensions();

    React.useEffect(() => {
        getWalletDetails();
    }, []);

    const getWalletDetails = async () => {
        try {
            await Util.SharedProcess.GetWalletDetails(reduxState.UserDetails.wallets[0].id);
        } catch (e) {

        }
    };

    const onClose = React.useCallback(() => {
        // passCodeModalRef.current.onClose();
    }, []);

    const share = () => {
        Util.Functions.Share('Shared Success');
    };
    const messageGenerator = React.useCallback(() => {
        switch (props.transferType) {
            case 'requestMoney':
                return 'transfer.messages.4';
            default:
                return 'transfer.messages.1';
        }
    }, [props.transferType]);
    return (
        <SliderModal ref={passCodeModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                     heightSizes={[height]} selectedHeightIndex={1} isModal={false}>
            <Pages_SuccessPage amt={Util.Functions.MoneyFormat(TransferProcess.txnDetails.total)}
                               closeAction={props.close} type={'transfer'}
                               actionButton={[
                                   {label: t('transfer.share'), action: share}, {
                                       label: t('transfer.done'),
                                       action: props.close,
                                   }]}
                               message={t(messageGenerator())}/>
        </SliderModal>
    );
};
