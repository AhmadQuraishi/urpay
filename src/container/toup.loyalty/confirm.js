// @flow
import * as React from 'react';
import API from '../../api';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {Util} from '../../util';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Topup_OTP} from './otp';
import {TopupLoyalityContext} from './index';
import type {OnInitiateFinishedType, OnValidationFinishedType, TopupLoyalityContextType} from './index.type';
import {TxnConfirmationCalculations} from '../../components/TxnConfirmationCalculations';
import Card from '../../components/Card';
import {DeviceEventEmitter, View} from 'react-native';

type Props = {
    setPageName: (pageName: string | null)=>void,
    onValidateFinish: (data: OnValidationFinishedType)=>void,
    onInitiate: (data: OnInitiateFinishedType)=>void,
};
export const Topup_Loyalty_Confirm = (props: Props): React.Node => {
    const topupLoyalityContextState: TopupLoyalityContextType = React.useContext<TopupLoyalityContextType>(TopupLoyalityContext);
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const modalRef = React.useRef();
    const {width, height} = Util.Functions.GetDeviceDimensions();
    const [txnDetails, setTxnDetails] = React.useState<{ vat: string, fees: string, total: string, otpToken: string, mobile: string, txnRefNum: string }>(null);
    const [showPasscode, setShowPasscode] = React.useState(false);

    React.useEffect(() => {
        const eventListener = DeviceEventEmitter.addListener('eventKey', props.onCancel);
        return (() => {
            eventListener.remove();
        });
    }, []);
    React.useEffect(() => {
        if (topupLoyalityContextState.pageName === 'confirm') {
            validateTxn();
        }
    }, [topupLoyalityContextState.pageName]);

    const closePasscode = React.useCallback((closeUsingRef: boolean) => {
        setShowPasscode(false);
    }, []);

    const validateTxn = async () => {
        try {
            const response = await API.API_Calls.Payments.loyaltyPointTopupValidate({
                amount: parseFloat(Util.Functions.MoneyFormatRemove(topupLoyalityContextState.selectedAmt)),
                currency: 'SAR',
                txnType: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY,
                walletNum: reduxState.UserDetails.wallets[0].id,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger', false));
                topupLoyalityContextState.setPageName(null);
                topupLoyalityContextState.setPageName(null);
            }
            props.onValidateFinish({
                fees: response.body.feeAmt.value,
                vat: response.body.vatAmt.value,
                total: parseFloat(topupLoyalityContextState.selectedAmt) + parseFloat(response.body.vatAmt.value) + parseFloat(response.body.feeAmt.value),
            });
        } catch (e) {
            console.log(e);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
            topupLoyalityContextState.setPageName(null);
        }
    };

    const initiatOTP = async () => {
        try {
            const response = await API.API_Calls.Payments.loyaltyPointTopupInitiat({
                walletNum: reduxState.UserDetails.wallets[0].id,
                amount: parseFloat(Util.Functions.MoneyFormatRemove(topupLoyalityContextState.selectedAmt)),
                currency: 'SAR',
                txnType: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger', false));
                topupLoyalityContextState.setPageName(null);
            }

            props.onInitiate({
                ref: response.body.txnRefNum,
                mobile: response.body.mobileNumber,
                otpToken: response.body.otpToken,
            });
            props.setPageName('otp');
        } catch (e) {
            console.log(e);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
            props.setPageName(null);
        }
    };

    const onSubmit = async (otp) => {
        try {
            const response = await API.API_Calls.Payments.loyaltyPointTopupConfirm({
                walletNum: reduxState.UserDetails.wallets[0].id,
                amount: parseFloat(Util.Functions.MoneyFormatRemove(topupLoyalityContextState.selectedAmt)),
                currency: 'SAR',
                otpToken: txnDetails.otpToken,
                otpValue: otp,
                txnRefNumb: txnDetails.txnRefNum,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger', false));
                topupLoyalityContextState.setPageName(null);
            } else {
                topupLoyalityContextState.setPageName('otp');
                // props.onSuccess(parseFloat(Util.Functions.MoneyFormatRemove(topupLoyalityContextState.selectedAmt)));
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger', false));
            topupLoyalityContextState.setPageName(null);

        }
    };


    if (topupLoyalityContextState.selectedAmt === null || topupLoyalityContextState.validationResult === null) {
        return (<ActivityIndicator color={AppStyles.primary_color_3} size={'small'}/>);
    }
    return (
        <View style={{width: '100%'}}>
            <Card>
                <TxnConfirmationCalculations
                    data={[
                        {
                            label: t('transfer.transferAmt'),
                            value: topupLoyalityContextState.selectedAmt,
                            type: 'amount',
                        },
                        {
                            label: t('transfer.fee'),
                            value: topupLoyalityContextState.validationResult.fees,
                            type: 'amount',
                        },
                        {
                            label: t('transfer.vat'),
                            value: topupLoyalityContextState.validationResult.vat,
                            type: 'amount',
                        },
                        {
                            label: 'Total',
                            value: topupLoyalityContextState.validationResult.total,
                            type: 'amount',
                            isTotal: true,
                        },
                    ]}/>
            </Card>

            <ConfirmSlider isModel={true} placeHolder={'conform'} onConfirm={initiatOTP}/>

        </View>
    );
};
