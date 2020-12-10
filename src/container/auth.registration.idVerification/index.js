// @flow
import * as React from 'react';
import {bindActionCreators} from "redux";
import {connect} from "react-redux";
import type {OptionCardProps} from "../../components/Cards.OptionCard";
import {Pages_IDVerification} from "../../components/Pages.IdVerificationOptions";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux/redux.actions/setLoginStatus";
import {withTranslation} from "react-i18next";
import {Registration_AbsherVerification} from "../auth.registration.absherVerification";
import Registration_YakeenVerification from "../auth.registration.yakeenVerification";
import {Registration_ARBVerification} from "../auth.registration.arbVerification";


type Props = {
    close: ()=>void,
    pageHeaderText: string,
    t: any,
};
type State = {
    activeOptionIndex: null | number,
    verificationType: null | 'arb' | 'absher' | 'yakeen',
};

class Registration_IDVerification extends React.Component<Props, State> {

    setupCard: Array<OptionCardProps> = [
        {
            primaryAction: {
                label: this.props.t('authentication.verifyNow'),
                action: this.verify.bind(this, 'arb')
            },
            secondaryAction: {
                label: this.props.t('authentication.no'),
                action: this.notRajhiCustomer.bind(this, 'arb')
            },
            header: {text: this.props.t('authentication.messages.6')},
            subHeader: {text: this.props.t('authentication.messages.7')},
            subTitle: {text: `${this.props.t('authentication.option')} 1`}
        },
        {
            primaryAction: {
                label: this.props.t('authentication.verifyNow'),
                action: this.verify.bind(this, 'absher')
            },
            secondaryAction: {
                label: this.props.t('authentication.no'),
                action: this.notRajhiCustomer.bind(this, 'absher')
            },
            header: {text: this.props.t('authentication.messages.8')},
            subHeader: {text: this.props.t('authentication.messages.9')},
            subTitle: {text: `${this.props.t('authentication.option')} 2`}
        },
        {
            primaryAction: {
                label: this.props.t('authentication.verifyNow'),
                action: this.verify.bind(this, 'yakeen')
            },
            secondaryAction: {
                label: this.props.t('authentication.no'),
                action: this.notRajhiCustomer.bind(this, 'yakeen')
            },
            header: {text: this.props.t('authentication.messages.10')},
            subHeader: {text: this.props.t('authentication.messages.11')},
            subTitle: {text: `${this.props.t('authentication.option')} 3`}
        }
    ]

    constructor(props) {
        super(props);
        this.state = {
            activeOptionIndex: null,
            verificationType: null
        }
    }

    verify(type: 'arb' | 'absher' | 'yakeen') {
        switch (type) {
            case 'arb':
                this.setState({verificationType: type});
                break;
            case 'absher':
                this.setState({verificationType: type});
                break;
            case 'yakeen':
                this.setState({verificationType: type});
                break;
        }
    }

    closeVerification(type: 'arb' | 'absher' | 'yakeen') {
        switch (type) {
            case 'arb':
                this.setState({verificationType: null});
                break;
            case 'absher':
                this.setState({verificationType: null});
                break;
            case 'yakeen':
                this.setState({verificationType: null});
                break;
        }
    }

    notRajhiCustomer() {
        this.setState({activeOptionIndex: 1});
    }


    render() {
        return (
            <>
                <Pages_IDVerification changeOptionMode={'any'}
                                      pageHeaderText={'Please verify your ID using one of below options'}
                                      options={this.setupCard}/>
                {
                    this.state.verificationType === 'absher' &&
                    <Registration_AbsherVerification close={this.closeVerification.bind(this, 'absher')}/>
                }
                {
                    this.state.verificationType === 'yakeen' &&
                    <Registration_YakeenVerification close={this.closeVerification.bind(this, 'yakeen')}
                                                     navigation={this.props.navigation}/>
                }
                {
                    this.state.verificationType === 'arb' &&
                    <Registration_ARBVerification close={this.closeVerification.bind(this, 'arb')}
                                                  navigation={this.props.navigation}/>
                }
            </>
        )
    }
};

const mapActionToProps = (dispatch) => {
    return bindActionCreators({SetLoginStatus: SetLoginStatus}, dispatch);
}

export default connect(null, mapActionToProps)(withTranslation()(Registration_IDVerification))
