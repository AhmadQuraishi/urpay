// @flow
import * as React from 'react';
import {View} from 'react-native';
import {Util} from '../../util';
import API from '../../api';
import {TopupOptionsContext} from '../topup.options';
import type {TopupOptionsContextType} from '../topup.options/index.type';
import {useTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {AppStyles} from '../../App.style';
import Text from '../../components/Text';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Topup_ApplePay_Success} from './successMessage';

type Props = {
    onClose: ()=>void,
};
export const Topup_ApplePay = (props: Props): * => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const topupOptionsContextState: TopupOptionsContextType = React.useContext(TopupOptionsContext);
    const {t} = useTranslation();
    const [isSuccess, setIsSuccess] = React.useState(null);

    React.useEffect(() => {
        // validateTxn();
    }, []);


    const validateTxn = async () => {
        try {
            const validateResponse = await validateApplePayTxn(topupOptionsContextState.amt.current);
            const paymentRequest = await Util.Functions.SetApplePayPaymentDetails({
                id: 'apple_pay_payment',
                totalAmt: validateResponse.total,
                totalLabel: 'Total',
                itemsList: [
                    {label: t('topUp.applePayProductLabel'), value: topupOptionsContextState.amt.current},
                    {label: t('topUp.fees'), value: validateResponse.fees},
                    {label: t('topUp.vat'), value: validateResponse.vat},
                ],
            });
            var paymentProcess = await paymentRequest.show();
            const {transactionIdentifier, paymentData, paymentMethod} = paymentProcess.details;
            const response = await API.API_Calls.Payments.executeApplePay({
                walletNum: reduxState.UserDetails.wallets[0].id,
                amt: topupOptionsContextState.amt.current,
                currency: 'SAR',
                applePayToken: transactionIdentifier,
                paymentData: JSON.stringify(paymentData),
                cardNetwork: paymentMethod.network,
                cardSuffix: paymentMethod.name.split(' ')[1],
                transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY,
                cardType: paymentMethod.type,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                paymentProcess.complete('fail');
                return;
            }
            paymentProcess.complete('success');
            setIsSuccess(true);
        } catch (e) {
            console.log(e);
            //finish the process and close the modal
            if (paymentProcess) {
                paymentProcess.complete('fail');
            }
            // setIsSuccess(false);
            dispatch(SetToast(t('topUp.messages.4'), 'danger'));
            setTimeout(() => {
                props.onClose();
            }, 1000);
        }
    };

    const validateApplePayTxn = async (txnAmt: string): Promise<{ fees: string, vat: string, total: string }> => {
        try {
            const response = await API.API_Calls.Payments.validateCardTopUp({
                amt: parseFloat(txnAmt),
                cardNetwork: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY,
                currency: Util.Constants.CURRENCY,
                walletNum: reduxState.UserDetails.wallets[0].id,
            });

            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                const fees = parseFloat(response.body[0].feeAmt.value);
                const vat = parseFloat(response.body[0].vatAmt.value);
                const total = parseFloat(txnAmt) + fees + vat;
                return Promise.resolve({fees, vat, total});
            }
        } catch (e) {
            console.log(e);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
            return Promise.reject(e);
        }
    };


    return (
        <View style={{minHeight: 300}}>
            {/*{isSuccess === null && <ActivityIndicator color={AppStyles.primary_color_3} size={'large'}/>}*/}
            {isSuccess === null && <Topup_ApplePay_Success/>}
        </View>
    );
};
