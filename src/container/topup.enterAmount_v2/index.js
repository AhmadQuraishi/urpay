// @flow
import * as React from 'react';
import {View} from 'react-native';
import {connect} from "react-redux";
import {bindActionCreators} from "redux";
import Pages_TopUp from "../../components/Pages.TopupEnterAmount";
import {TopupProcess} from "../../components/TopupProcess";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {SetToast} from "../../redux/redux.actions/setToast";


type Props = {};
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

    setAmountAction = (value, formattedAmt) => {
        if (parseFloat(value) > 0) {
            this.setState({enteredAmt: value, showPaymentProcess: true, formattedAmt: formattedAmt});
        }
    };

    closePaymentProcess = () => {
        this.setState({showPaymentProcess: false});
    }


    onSuccess = () => {
        this.setState({showPaymentProcess: false})
        this.props.navigation.navigate('TopupSuccess', {amt: this.state.formattedAmt});
    }

    render() {
        return (
            <>
                <View style={{flex: 1}}>
                    <Pages_TopUp max={400} balacne={this.props.UserDetails.availableBalance} remaining={200}
                                 action={this.setAmountAction}/>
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

export default connect(mapStateToProps, mapActionToProps)(Topup_EnterAmount_V2)
