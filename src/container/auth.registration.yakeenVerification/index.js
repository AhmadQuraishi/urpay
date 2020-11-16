// @flow
import * as React from 'react';
import {View, Modal} from 'react-native';
import API from '../../api';
import {Pages_DateSelection} from "../../components/Pages.DateSelection";
import {useTranslation, withTranslation} from "react-i18next";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {useDispatch, useSelector, connect} from "react-redux";
import {SetToast} from "../../redux/redux.actions/setToast";
import {useNavigation} from "@react-navigation/core";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux/redux.actions/setLoginStatus";
import {Loader} from "../../components/Loader";
import {bindActionCreators} from "redux";


type Props = {
    close: ()=>void,
    navigation: any,
};

type States = {
    isVisible: boolean,
    submitting: boolean,
}

class Registration_YakeenVerification extends React.Component<Props, States> {
    constructor(props) {
        super(props);
        this.state = {
            submitting: false,
            isVisible: false
        }
    }

    componentDidMount(): * {
        this.setState({isVisible: true});
    }

    onClose = () => {
        //close the modal first
        this.setState({isVisible: false});

        //unmount the component from parent
        setTimeout(() => {
            this.props.close()
        }, 200);
    }

    onSubmit = async (values) => {
        const {t} = this.props;
        //close the modal first
        const dateOfBirth = `${values.year}-${values.month}`;

        try {
            this.setState({submitting: true});
            const response = await API.API_Calls.Authentication.executeYakeenConsumerVerification({
                consumerId: this.props.UserDetails.consumerId,
                dateOfBirth: dateOfBirth
            });

            if (response.withError === true) {
                this.props.SetToast(API.getErrorMessage(response.errorCode), 'danger')
                //stop loader and unmount component
                this.setState({submitting: false}, () => {
                    this.props.close();
                });
            } else {
                this.props.SetToast(t('authentication.messages.13'), 'success');
                //stop loader and navigate to dashboard
                this.setState({submitting: false, isVisible: false}, () => {
                    this.props.navigation.navigate('Auth_EnableBio');
                });
            }

        } catch (e) {
            this.props.SetToast(API.getErrorMessage(e.errorCode, e), 'danger');
            //stop loader and unmount component
            this.setState({submitting: false}, () => {
                this.props.close();
            });
        }


    }

    render() {
        const {t} = this.props;
        return (
            <>
                <Modal visible={this.state.isVisible} animationType={'slide'}>
                    <Pages_DateSelection pageHeader={t('authentication.dateOfBirth')} dateType={'gregorian'}
                                         message={t('authentication.messages.12')}
                                         includeDay={false} onClose={this.onClose} onSubmit={this.onSubmit}/>
                </Modal>
                <Loader visible={this.state.submitting}/>
            </>
        );
    }
}


const mapActionToProps = (dispatch) => {
    return bindActionCreators({SetToast, SetLoginStatus}, dispatch);
}

const mapStateToProps = ({UserDetails}: ReducerTypes) => {
    return ({UserDetails})
}

export default connect(mapStateToProps, mapActionToProps)(withTranslation()(Registration_YakeenVerification))
