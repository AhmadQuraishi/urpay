// @flow
import * as React from 'react';
import {View} from 'react-native';
import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import {withTranslation} from 'react-i18next';
import Pages_EnterAmt from '../../components/Pages.EnterAmount';
import {TopupProcess} from '../../components/TopupProcess';
import type {ReducerTypes} from '../../redux/redux.reducers';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import {Topup_Loyalty_Confirm} from '../toup.loyalty.confirm';


type Props = {
    route: {
        params: {
            topUpOptionId: string
        }
    }
};
type States = {
    enteredAmt: string | number,
    formattedAmt: string,
    showPaymentProcess: boolean,
    showLoyaltyPointProcess: boolean,
    submitting: boolean,
};

class Topup_EnterAmount_V2 extends React.Component<Props, States> {
    constructor(props: Props) {
        super(props);
        this.state = {
            enteredAmt: null,
            showPaymentProcess: false,
            showLoyaltyPointProcess: false,
            formattedAmt: null,
            submitting: false,
        };

    }

    componentDidMount(): * {
        this.props.SetIsTabsShowing(false);
    }

    componentWillUnmount(): * {
        this.props.SetIsTabsShowing(true);
    }


    setAmountAction = async (value, formattedAmt) => {
        //get topUpOptionId from the params
        console.log('here it is ', formattedAmt);
        const {topUpOptionId} = this.props.route.params;

        if (parseFloat(value) > 0) {
            switch (topUpOptionId) {
                case Util.Constants.TOP_UP_OPTION_IDS.DEBIT_CREDIT_CARD:
                    this.setState({enteredAmt: value, showPaymentProcess: true, formattedAmt: formattedAmt});
                    break;
                case Util.Constants.TOP_UP_OPTION_IDS.LOYALTY_POINTS:
                    this.setState({enteredAmt: value, showLoyaltyPointProcess: true, formattedAmt: formattedAmt});
                    break;
                case Util.Constants.TOP_UP_OPTION_IDS.APPLE_PAY:
                    try {
                        this.setState({enteredAmt: value, formattedAmt: formattedAmt});
                        const validateResponse = await this.validateApplePayTxn(value);
                        const paymentRequest = await Util.Functions.SetApplePayPaymentDetails({
                            id: 'apple_pay_payment',
                            totalAmt: validateResponse.total,
                            totalLabel: 'Total',
                            itemsList: [
                                {label: this.props.t('topUp.applePayProductLabel'), value: value},
                                {label: this.props.t('topUp.fees'), value: validateResponse.fees},
                                {label: this.props.t('topUp.vat'), value: validateResponse.vat},
                            ],
                        });
                        var paymentProcess = await paymentRequest.show();
                        const {transactionIdentifier, paymentData, paymentMethod} = paymentProcess.details;
                        const response = await API.API_Calls.Payments.executeApplePay({
                            walletNum: this.props.UserDetails.wallets[0].id,
                            amt: value,
                            currency: 'SAR',
                            applePayToken: transactionIdentifier,
                            paymentData: JSON.stringify(paymentData),
                            cardNetwork: paymentMethod.network,
                            cardSuffix: paymentMethod.name.split(' ')[1],
                            transactionRequestType: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY,
                            cardType: paymentMethod.type,
                        });
                        if (response.withError === true) {
                            this.props.SetToast(API.getErrorMessage(response.errorCode), 'danger');
                            paymentProcess.complete('fail');
                            return;
                        }
                        paymentProcess.complete('success');
                        this.onSuccess(value);
                    } catch (e) {
                        console.log(e);
                        //finish the process and close the modal
                        paymentProcess.complete('fail');
                        this.props.SetToast(this.props.t('topUp.messages.4'), 'danger');
                    }
            }
        }
    };


    validateApplePayTxn = async (txnAmt: string): Promsie<{ fees: string, vat: string, total: string }> => {
        try {
            const response = await API.API_Calls.Payments.validateCardTopUp({
                amt: parseFloat(txnAmt),
                cardNetwork: Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY,
                currency: Util.Constants.CURRENCY,
                walletNum: this.props.UserDetails.wallets[0].id,
            });
            if (response.withError === true) {
                this.props.SetToast(API.getErrorMessage(response.errorCode), 'danger');
            } else {
                const fees = parseFloat(response.body[0].feeAmt.value);
                const vat = parseFloat(response.body[0].vatAmt.value);
                const total = parseFloat(txnAmt) + fees + vat;
                return Promise.resolve({fees, vat, total});
            }
        } catch (e) {
            console.log(e);
            this.props.SetToast(API.getErrorMessage(e.errorCode), 'danger');
            return Promise.reject(e);
        }
    };

    closePaymentProcess = () => {
        this.setState({showPaymentProcess: false, showLoyaltyPointProcess: false});
    };


    onSuccess = (amount: string) => {
        console.log('here is the amount ', amount);
        this.setState({showPaymentProcess: false});
        this.props.navigation.navigate('TopupSuccess', {amt: Util.Functions.MoneyFormat(amount)});
    };

    onClose = () => {
        this.props.navigation.goBack();
    };
    transactionTypeDecider = () => {
        const {topUpOptionId} = this.props.route.params;
        switch (topUpOptionId) {
            case Util.Constants.TOP_UP_OPTION_IDS.APPLE_PAY:
                return Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY;
            case Util.Constants.TOP_UP_OPTION_IDS.LOYALTY_POINTS:
                return Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_LOYALTY;
            default:
                return Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA;

        }

    };

    render() {
        const {t} = this.props;
        return (
            <>
                <View style={{flex: 1}}>
                    <Pages_EnterAmt balance={this.props.UserDetails.availableBalance}
                                    headerTitle={t('topUp.topupPayment')}
                                    txnType={this.transactionTypeDecider()}
                                    action={this.setAmountAction} closeAction={this.onClose}/>
                    {
                        this.state.showPaymentProcess === true &&
                        <TopupProcess close={this.closePaymentProcess} amt={this.state.formattedAmt}
                                      onSuccess={this.onSuccess}/>
                    }
                    {
                        this.state.showLoyaltyPointProcess === true &&
                        <Topup_Loyalty_Confirm amt={this.state.formattedAmt} onClose={this.closePaymentProcess}/>
                    }
                </View>
            </>
        );
    }
}


const mapActionToProps = (dispatch) => {
    return bindActionCreators({SetToast, SetIsTabsShowing}, dispatch);
};

const mapStateToProps = ({UserDetails}: ReducerTypes) => {
    return ({UserDetails});
};

export default connect(mapStateToProps, mapActionToProps)(withTranslation()(Topup_EnterAmount_V2));
