// @flow
import * as React from 'react';
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import type {OptionCardProps} from "../../components/Cards.OptionCard";
import {Pages_IDVerification} from "../../components/Pages.IdVerificationOptions";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux.actions/setLoginStatus";


type Props = {
    close: ()=>void,
    pageHeaderText: string,
};
type State = {
    activeOptionIndex: number,
};

class Login_IDVerification extends React.Component<Props, State> {

    setupCard: Array<OptionCardProps> = [
        {
            primaryAction: {label: 'Verify Now', action: this.rajhiVerify.bind(this)},
            secondaryAction: {label: 'No', action: this.notRajhiCustomer.bind(this)},
            header: {text: 'Al Rajhi Customer Verification'},
            subHeader: {text: 'Verify your account by Alrajhi to get full privilege'},
            subTitle: {text: 'Option 1'}
        },
        {
            primaryAction: {label: 'Verify Now', action: this.rajhiVerify.bind(this)},
            secondaryAction: {label: 'No', action: this.notRajhiCustomer.bind(this)},
            header: {text: 'Al Rajhi Customer Verification'},
            subHeader: {text: 'Verify your account by Alrajhi to get full privilege'},
            subTitle: {text: 'Option 1'}
        }
    ]

    constructor(props) {
        super(props);
        this.state = {
            activeOptionIndex: null
        }
    }

    notRajhiCustomer() {
        this.setState({activeOptionIndex: 1});
    }

    rajhiVerify() {
        this.props.SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN);
    }

    render() {
        return (
            <Pages_IDVerification activeOption={this.state.activeOptionIndex} close={() => {
            }} pageHeaderText={'Please verify your ID using one of below options'} options={this.setupCard}/>
        )
    }
};

const mapActionToProps = (dispatch) => {
    return bindActionCreators({SetLoginStatus: SetLoginStatus}, dispatch);
}

export default connect(null, mapActionToProps)(Login_IDVerification)
