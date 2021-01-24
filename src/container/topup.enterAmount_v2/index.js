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
    submitting: boolean,
};

class Topup_EnterAmount_V2 extends React.Component<Props, States> {
    constructor(props: Props) {
        super(props);
        this.state = {
            enteredAmt: null,
            showPaymentProcess: false,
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
        const {topUpOptionId} = this.props.route.params;

        if (parseFloat(value) > 0) {
            switch (topUpOptionId) {
                case Util.Constants.TOP_UP_OPTION_IDS.DEBIT_CREDIT_CARD:
                    this.setState({enteredAmt: value, showPaymentProcess: true, formattedAmt: formattedAmt});
                    break;
                case Util.Constants.TOP_UP_OPTION_IDS.APPLE_PAY:
                    try {
                        const paymentRequest = await Util.Functions.SetApplePayPaymentDetails('apple_pay_payment', this.props.t('topUp.applePayProductLabel'), formattedAmt, this.props.t('topUp.applePayProductLabel'), formattedAmt);
                        var paymentProcess = await paymentRequest.show();
                        const {transactionIdentifier, paymentData} = paymentProcess.details;
                        const response = API.API_Calls.Payments.executeApplePay({
                            amt: value,
                            applePayToken: paymentRequest.transactionIdentifier,
                            currency: 'SAR',
                            cardType: 'VISA',
                            displayNumber: '',
                            walletNum: this.props.UserDetails.wallets[0].id,
                        });

                        /*
                        transactionIdentifier - paymentData
                        2A51B3ED55D33F50C14770675CCF0003C501E40E8F9A6BCFA803612C5C95736E ---- {"data": "CthhcdFSQFBJp+Om87ZKHfWC42Pl8Np+M/EIFVgiMuJqptT2J9F7F9VlQWzlc9DcS9Tb8NPOSC6l8e4a8BdB7ZXwFYkm+A6cfOOFufe6DtP2xvJ5Oj3Mq06tBjhZt+SR+crWEeFkJf3yoQBZ2SFCLjUUm2PpJ1XgmSiG6mMnh+fVyfIAUyki515332M6EY8NqoMylM8LHuY0RpmUN6W+pJdWrqJqXyigvlXrIm8VxAIvj+UPXBz2GiY9ArEB5FDlvYr7j6w4L2WiMgUTMBkr6ry8KxhaXfZeJ8z6/ZAg3SdUIqsJ3F7DpSQS7KWypH0RCUTkPbwp0WDLN9Dim4vKoMpBg2QP4J5Upo6iUieGDU+smJ86TYgfTsVz1uTynSMhENhvwRCi20gu/WhU7GvaG/Zx8RwoL+9d6Go2OZtq7rTWYA1+YaQL8fwn7fOSXJ/zJQnPq5k=", "header": {"ephemeralPublicKey": "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEl7lXpdm8wXrU5L03j/YwQgu5kKkleSkoQsuzKBgeF19dP3/zSfr+dQTAp8Qu14Z4Wkk8J0os88s/GGchcFUbWQ==", "publicKeyHash": "Ej7M1DUg0fw4jnl2Opk0rZKm4PlcK6peA4UkmMkqqdM=", "transactionId": "2a51b3ed55d33f50c14770675ccf0003c501e40e8f9a6bcfa803612c5c95736e"}, "signature": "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", "version": "EC_v1"}
                         */
                        paymentProcess.complete('fail');
                    } catch (e) {
                        console.log(e);
                        //finish the process and close the modal
                        paymentProcess.complete('fail');
                        this.props.SetToast(this.props.t('topUp.messages.4'), 'danger');
                    }
            }
        }
    };

    closePaymentProcess = () => {
        this.setState({showPaymentProcess: false});
    };


    onSuccess = () => {
        this.setState({showPaymentProcess: false});
        this.props.navigation.navigate('TopupSuccess', {amt: this.state.formattedAmt});
    };

    onClose = () => {
        this.props.navigation.goBack();
    };

    render() {
        const {t} = this.props;
        return (
            <>
                <View style={{flex: 1}}>
                    <Pages_EnterAmt balance={this.props.UserDetails.availableBalance}
                                    headerTitle={t('topUp.topupPayment')}
                                    txnType={Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA}
                                    action={this.setAmountAction} closeAction={this.onClose}/>
                    {
                        this.state.showPaymentProcess === true &&
                        <TopupProcess close={this.closePaymentProcess} amt={this.state.formattedAmt}
                                      onSuccess={this.onSuccess}/>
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
