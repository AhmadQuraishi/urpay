// @flow
import * as React from 'react';
import {View} from 'react-native';
import {SliderModal} from '../SliderModal';
import {AppStyles} from '../../App.style';
import type {TransferProcessContextTypes, TransferProcessType} from './index';
import {TransferProcessContext} from './index';
import {Util} from '../../util';
import {Pages_SuccessPage} from '../Pages.SuccessPage';
import {useTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import Button from '../Button';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../routes/RoutesList';
import {LOGIN_STATUS} from '../../redux/redux.actions/setLoginStatus';


type Props = {
    txnId: string,
    close: ()=>void,
    transferType: TransferProcessType,
};
export const TransferProcess_SuccessPage = (props: Props) => {
    const {t} = useTranslation();
    const navigation = useNavigation();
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

    const share = () => {
        Util.Functions.Share('Shared Success');
    };

    const splitBill = () => {
        navigation.reset({
            index: 0, routes: [
                {name: PrivateRoutes.DASHBOARD.SPLIT_BILL, params: {id: props.txnId}},
            ],
        });
    };

    const actionsList = () => {
        switch (props.transferType) {
            case 'toMerchant':
                return ([
                    {label: t('general.share'), icon: 'Share', action: share},
                    ...reduxState.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN ? [{
                        label: t('general.split'),
                        icon: 'SplitBill',
                        action: splitBill,
                    }] : [],
                ]);
            default:
                return ([
                    {label: t('general.share'), icon: 'Share', action: share},
                ]);
        }
    };

    const messageGenerator = React.useCallback(() => {
        switch (props.transferType) {
            case 'requestMoney':
            case 'bulkRequest':
            case 'splitBill':
                return 'transfer.messages.4';
            case 'issueNewCard':
                return 'transfer.messages.5';
            case 'internationalBenef':
                return 'transfer.messages.6';
            default:
                return 'transfer.messages.1';
        }
    }, [props.transferType]);

    const getTxnType = () => {
        switch (props.transferType) {
            case 'issueNewCard':
                return 'issueNewCard';
            case 'internationalBenef':
                return props.transferType;
            default:
                return 'transfer';
        }
    };

    return (
        <SliderModal ref={passCodeModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                     heightSizes={[height]} selectedHeightIndex={1} isModal={false}>
            <Pages_SuccessPage amt={Util.Functions.MoneyFormat(TransferProcess.txnDetails.total)} id={props.txnId}

                               closeAction={props.close} type={getTxnType()} tabsActions={actionsList()}
                               actionButton={[
                                   {
                                       label: t('transfer.done'),
                                       action: props.close,
                                   }]}
                               message={t(messageGenerator())}/>
        </SliderModal>
    );
};
