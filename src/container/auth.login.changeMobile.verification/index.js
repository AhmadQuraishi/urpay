// @flow
import * as React from 'react';
import {bindActionCreators} from 'redux';
import {connect} from 'react-redux';
import API from '../../api';
import type {OptionCardProps} from '../../components/Cards.OptionCard';
import {Pages_IDVerification} from '../../components/Pages.IdVerificationOptions';
import {LOGIN_STATUS, SetLoginStatus} from '../../redux/redux.actions/setLoginStatus';
import {withTranslation} from 'react-i18next';
import {Registration_AbsherVerification} from '../auth.registration.absherVerification';
import Registration_YakeenVerification from '../auth.registration.yakeenVerification';
import {Registration_ARBVerification} from '../auth.registration.arbVerification';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import {PublicRoutes} from '../../routes/RoutesList';
import {Login_ChangeMobile_AbsherVerification} from '../auth.login.absherVerification';


type Props = {
    close: ()=>void,
    pageHeaderText: string,
    t: any,
};
type State = {
    activeOptionIndex: null | number,
    verificationType: null | 'arb' | 'absher' | 'yakeen',
};

class Login_ChangeMobile_Verification extends React.Component<Props, State> {

    setupCard: Array<OptionCardProps> = [
        {
            primaryAction: {
                label: this.props.t('authentication.verifyNow'),
                action: this.verify.bind(this, 'absher'),
            },
            secondaryAction: {
                label: this.props.t('authentication.no'),
                action: this.cancel.bind(this, 'absher'),
            },
            header: {text: this.props.t('authentication.messages.8')},
            subHeader: {text: this.props.t('authentication.messages.9')},
            subTitle: {text: `${this.props.t('authentication.option')} 2`},
        },
    ];

    constructor(props) {
        super(props);
        const {route} = this.props;
        this.state = {
            activeOptionIndex: null,
            verificationType: null,
        };
        this.props.SetIsTabsShowing(false);
    }

    componentWillUnmount(): * {
        this.props.SetIsTabsShowing(true);
    }

    cancel() {
        Util.Functions.Alert(this.props.t('authentication.cancelChangeMobileAlertTitle'), this.props.t('authentication.messages.23'), '34',
            this.props.t('general.yes'), this.props.t('general.cancel'), (id, isSuccess) => {
                if (isSuccess) {
                    this.props.navigation.reset({index: 0, routes: [{name: PublicRoutes.AUTHENTICATION.REGISTRATION}]});
                }
            });
    };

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

    async closeVerification(type: 'arb' | 'absher' | 'yakeen', navigate: boolean) {
        const {t} = this.props;
        let isVerified = false;
        switch (type) {
            case 'arb':
                this.setState({verificationType: null});
                if (navigate === true) {
                    isVerified = true;
                }
                break;
            case 'absher':
                this.setState({verificationType: null});
                if (navigate === true) {
                    isVerified = true;
                }
                break;
            case 'yakeen':
                this.setState({verificationType: null});
                if (navigate === true) {
                    isVerified = true;
                }
                break;
        }

        if (isVerified === true) {
            try {
                await Util.SharedProcess.GetConsumerDetails(this.props.UserDetails.consumerId);
            } catch (e) {
                this.props.SetToast(t('authentication.messages.17'), 'warning');
            }

            //user use this component from dashboard
            if (this.props.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
                this.props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
            } else if (this.props.UserDetails.consumerStatus === Util.Constants.USER_STATUS.INACTIVE) {
                //navigate to kyc page
                this.props.navigation.reset({index: 0, routes: [{name: PublicRoutes.AUTHENTICATION.REGISTRATION_KYC}]});
            } else if (this.props.LoginProcessStatues.isChangeMobile === true) {
                this.props.navigation.reset({index: 0, routes: [{name: PublicRoutes.AUTHENTICATION.LOGIN_PASSCODE}]});
            } else {
                const isBioSupported = await Util.Functions.IsDeviceSupportBio();
                if (isBioSupported) {
                    this.props.navigation.reset({index: 0, routes: [{name: 'Auth_EnableBio'}]});
                } else {
                    this.props.navigation.reset({index: 0, routes: [{name: 'Auth_EnableNotification'}]});
                }
            }
            this.props.SetToast(t('authentication.messages.14'), 'success');
        }
    }

    changeMobile = async () => {
        try {
            const response = await API.API_Calls.Authentication.changeMobile({
                consumerId: this.props.LoginProcessStatues.poiNumber,
                newMobileNumber: this.props.LoginProcessStatues.mobile,
            });
            if (response.withError === true) {
                this.props.SetToast(API.getErrorMessage(response.errorCode), 'danger');
                return;
            }
            this.props.navigation.reset({index: 0, routes: [{name: PublicRoutes.AUTHENTICATION.LOGIN_PASSCODE}]});
        } catch (e) {
            console.log(e);
            this.props.SetToast(API.getErrorMessage(e.errorCode, e), 'danger');
        }
    };


    close = () => {
        if (this.props.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
            return this.props.navigation.goBack;
        } else {
            return undefined;
        }
    };

    render() {
        const {t} = this.props;
        return (
            <>
                <Pages_IDVerification changeOptionMode={'in-order'} close={this.close()}
                                      pageHeaderText={t('authentication.messages.24')}
                                      options={this.setupCard} activeOption={this.state.activeOptionIndex}/>
                {
                    this.state.verificationType === 'absher' &&
                    <Login_ChangeMobile_AbsherVerification close={this.closeVerification.bind(this, 'absher')}/>
                }
            </>
        );
    }
};


const mapStateToProps = ({LoginStatus, UserDetails, LoginProcessStatues}: ReducerTypes) => {
    return ({LoginStatus, UserDetails, LoginProcessStatues});
};

const mapActionToProps = (dispatch) => {
    return bindActionCreators({SetLoginStatus: SetLoginStatus, SetToast, SetIsTabsShowing}, dispatch);
};

export default connect(mapStateToProps, mapActionToProps)(withTranslation()(Login_ChangeMobile_Verification));
