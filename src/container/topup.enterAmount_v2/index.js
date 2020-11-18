// @flow
import * as React from 'react';
import {View} from 'react-native';
import Pages_TopUp from "../../components/Pages.Topup";
import {PaymentProcess} from "../../components/PaymentProcess";


type Props = {};
type States = {
    enteredAmt: string | number,
    showPaymentProcess: boolean
};

export class Topup_EnterAmount_V2 extends React.Component<Props, States> {
    constructor(props: Props) {
        super(props);
        this.state = {
            enteredAmt: null,
            showPaymentProcess: false,
        }
    }

    setAmountAction = (value) => {

        if (parseFloat(value) > 0) {
            this.setState({enteredAmt: value, showPaymentProcess: true});
        }
    };

    closePaymentProcess = () => {
        this.setState({showPaymentProcess: false});
    }

    render() {
        return (
            <View style={{flex: 1}}>
                <Pages_TopUp max={30} balacne={30} remaning={200} action={this.setAmountAction}/>
                {this.state.showPaymentProcess === true && <PaymentProcess close={this.closePaymentProcess}/>}
            </View>
        );
    }
}
