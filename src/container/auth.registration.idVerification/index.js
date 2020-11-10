// @flow
import * as React from 'react';
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import type {OptionCardProps} from "../../components/Cards.OptionCard";
import {Pages_IDVerification} from "../../components/Pages.IdVerificationOptions";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux/redux.actions/setLoginStatus";
import {withTranslation} from "react-i18next";


type Props = {
    close: ()=>void,
    pageHeaderText: string,
    t: any,
};
type State = {
    activeOptionIndex: number,
};

class Registration_IDVerification extends React.Component<Props, State> {

    setupCard: Array<OptionCardProps> = [
        {
            primaryAction: {label: this.props.t('authentication.verifyNow'), action: this.rajhiVerify.bind(this)},
            secondaryAction: {label: this.props.t('authentication.no'), action: this.notRajhiCustomer.bind(this)},
            header: {text: this.props.t('authentication.messages.6')},
            subHeader: {text: this.props.t('authentication.messages.7')},
            subTitle: {text: `${this.props.t('authentication.option')} 1`}
        },
        {
            primaryAction: {label: this.props.t('authentication.verifyNow'), action: this.rajhiVerify.bind(this)},
            secondaryAction: {label: this.props.t('authentication.no'), action: this.notRajhiCustomer.bind(this)},
            header: {text: this.props.t('authentication.messages.8')},
            subHeader: {text: this.props.t('authentication.messages.9')},
            subTitle: {text: `${this.props.t('authentication.option')} 2`}
        },
        {
            primaryAction: {label: this.props.t('authentication.verifyNow'), action: this.rajhiVerify.bind(this)},
            secondaryAction: {label: this.props.t('authentication.no'), action: this.notRajhiCustomer.bind(this)},
            header: {text: this.props.t('authentication.messages.10')},
            subHeader: {text: this.props.t('authentication.messages.11')},
            subTitle: {text: `${this.props.t('authentication.option')} 3`}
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

export default connect(null, mapActionToProps)(withTranslation()(Registration_IDVerification))
