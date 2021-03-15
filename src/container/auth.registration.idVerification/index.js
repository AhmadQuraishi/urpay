// @flow
import * as React from 'react';
import {bindActionCreators} from 'redux';
import {connect} from 'react-redux';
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
        //check if we are in registration flow and hide arb option in case of failed to verify before
        ...this.props.route?.params?.notARB === true ? [] : [
            {
                primaryAction: {
                    label: this.props.t('authentication.verifyNow'),
                    action: this.verify.bind(this, 'arb'),
                },
                secondaryAction: {
                    label: this.props.t('authentication.no'),
                    action: this.notCustomerOf.bind(this, 'arb'),
                },
                header: {text: this.props.t('authentication.messages.6')},
                subHeader: {text: this.props.t('authentication.messages.7')},
                subTitle: {text: `${this.props.t('authentication.option')} 1`},
                benefitType:this.props.t("authentication.fullBenefit")
            }],
        {
            primaryAction: {
                label: this.props.t('authentication.verifyNow'),
                action: this.verify.bind(this, 'absher'),
            },
            secondaryAction: {
                label: this.props.t('authentication.no'),
                action: this.notCustomerOf.bind(this, 'absher'),
            },
            header: {text: this.props.t('authentication.messages.8')},
            subHeader: {text: this.props.t('authentication.messages.9')},
            subTitle: {text: `${this.props.t('authentication.option')} 2`},
            benefitType:this.props.t("authentication.fullBenefit")
        },
        ...this.props.UserDetails.wallets[0].tier === Util.Constants.TIERS_LIST.B ? [] : [
            {
                primaryAction: {
                    label: this.props.t('authentication.verifyNow'),
                    action: this.verify.bind(this, 'yakeen'),
                },
                secondaryAction: {
                    label: this.props.t('authentication.no'),
                    action: this.notCustomerOf.bind(this, 'yakeen'),
                },
                header: {text: this.props.t('authentication.messages.10')},
                subHeader: {text: this.props.t('authentication.messages.11')},
                subTitle: {text: `${this.props.t('authentication.option')} 3`},
                benefitType:this.props.t("authentication.lightBenefit")
            },
        ],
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

    async closeVerification(type: 'arb' | 'absher' | 'yakeen', navigate: boolean,ExtraValidation:boolean =false) {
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
                if(ExtraValidation){
                    this.setState({verificationType:"yakeen", });
                }
                else{
                this.setState({verificationType: null});
                if (navigate === true) {
                    isVerified = true;
                }}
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
                await Util.SharedProcess.GetConsumerDetails(this.props.UserDetails.consumerId,true);
            } catch (e) {
                this.props.SetToast(t('authentication.messages.17'), 'warning');
            }

            //user use this component from dashboard
            if (this.props.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
                this.props.navigation.reset({index: 0, routes: [{name: 'Dashboard'}]});
            } else if (this.props.UserDetails.consumerStatus === Util.Constants.USER_STATUS.INACTIVE) {
                //navigate to kyc page
                this.props.navigation.reset({index: 0, routes: [{name: PublicRoutes.AUTHENTICATION.REGISTRATION_KYC}]});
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

    async notCustomerOf(type) {
        switch (type) {
            case'arb':
                this.setState({activeOptionIndex: 1});
                break;
            case 'absher':
                if (this.props.UserDetails.wallets[0].tier === Util.Constants.TIERS_LIST.B) {
                    if (this.props.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
                        this.props.navigation.goBack();
                    } else {
                        this.props.SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN);
                    }
                } else {
                    const {route} = this.props;

                    this.setState({activeOptionIndex: route?.params?.notARB === true ? 1 : 2});
                }
                break;
            case 'yakeen':
                if (this.props.LoginStatus === LOGIN_STATUS.USER_LOGGED_IN) {
                    this.props.navigation.goBack();
                } else {
                    const isBioSupported = await Util.Functions.IsDeviceSupportBio();
                    if (isBioSupported) {
                        this.props.navigation.reset({index: 0, routes: [{name: 'Auth_EnableBio'}]});
                    } else {
                        this.props.navigation.reset({index: 0, routes: [{name: 'Auth_EnableNotification'}]});
                    }
                }
                break;

        }

    }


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
                                      pageHeaderText={t('authentication.messages.15')}
                                      options={this.setupCard} activeOption={this.state.activeOptionIndex}/>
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
        );
    }
};


const mapStateToProps = ({LoginStatus, UserDetails}: ReducerTypes) => {
    return ({LoginStatus, UserDetails});
};

const mapActionToProps = (dispatch) => {
    return bindActionCreators({SetLoginStatus: SetLoginStatus, SetToast, SetIsTabsShowing}, dispatch);
};

export default connect(mapStateToProps, mapActionToProps)(withTranslation()(Registration_IDVerification));
