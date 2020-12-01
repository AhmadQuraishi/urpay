// @flow
import * as React from 'react';
import {View} from 'react-native';
import {connect} from "react-redux";
import {bindActionCreators} from "redux";
import {withTranslation} from "react-i18next";
import Pages_TopUp from "../../components/Pages.TopupEnterAmount";
import {TopupProcess} from "../../components/TopupProcess";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {SetToast} from "../../redux/redux.actions/setToast";
import {Util} from "../../util";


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
        }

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
                        const paymentRequest = await Util.Functions.SetApplePayPaymentDetails('apple_pay_payment', this.props.t('topUp.applePayProductLabel'), formattedAmt, this.props.t('topUp.applePayProductLabel'), formattedAmt)
                        const paymentProcess = await paymentRequest.show()
                        const {paymentToken} = paymentProcess.details;
                    } catch (e) {
                        console.log(e);
                        this.props.SetToast(this.props.t('topUp.messages.4'), 'danger');
                    }
            }
        }
    };

    closePaymentProcess = () => {
        this.setState({showPaymentProcess: false});
    }


    onSuccess = () => {
        this.setState({showPaymentProcess: false})
        this.props.navigation.navigate('TopupSuccess', {amt: this.state.formattedAmt});
    }

    onClose = () => {
        this.props.navigation.goBack();
    }

    render() {
        return (
            <>
                <View style={{flex: 1}}>
                    <Pages_TopUp max={400} balacne={this.props.UserDetails.availableBalance} remaining={200}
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
    return bindActionCreators({SetToast}, dispatch)
}

const mapStateToProps = ({UserDetails}: ReducerTypes) => {
    return ({UserDetails});
}

export default connect(mapStateToProps, mapActionToProps)(withTranslation()(Topup_EnterAmount_V2))
