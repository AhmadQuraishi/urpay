// @flow
import * as React from 'react';
import {View, Modal} from 'react-native';
import moment from 'moment';
import API from '../../api';
import {Pages_DateSelection} from '../../components/Pages.DateSelection';
import {useTranslation, withTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector, connect} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useNavigation} from '@react-navigation/core';
import {LOGIN_STATUS, SetLoginStatus} from '../../redux/redux.actions/setLoginStatus';
import {Loader} from '../../components/Loader';
import {bindActionCreators} from 'redux';
import {Util} from '../../util';
import {SliderModal} from '../../components/SliderModal';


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
            isVisible: false,
        };
    }

    componentDidMount(): * {
        this.setState({isVisible: true});
    }

    onClose = () => {
        //close the modal first
        this.setState({isVisible: false});

        //unmount the component from parent
        setTimeout(() => {
            this.props.close();
        }, 200);
    };

    onSubmit = async (values) => {
        const {t, UserDetails} = this.props;

        const year = values.date.substring(6);
        const month = values.date.substring(3, 5);
        const day = values.date.substring(0, 2);
        const idType = Util.Functions.GetIDType(UserDetails.poiNumber);
        const sendData = {
            consumerId: UserDetails.consumerId,
        };

        if (idType === Util.Constants.POI_TYPES.NATION_ID) {
            sendData.idExpiryDate = `${year}-${month}-${day}`;
        } else {
            sendData.dateOfBirth = `${year}-${month}-${day}`;
        }

        const diff = moment().diff(moment(values.date, 'DD/MM/YYYY'), 'days');
        if (idType === Util.Constants.POI_TYPES.NATION_ID) {
            if (diff >= 0) {
                this.props.SetToast('Invalid Date', 'warning');
                return;
            }
        } else {
            if (diff <= 0) {
                this.props.SetToast('Invalid Date', 'warning');
                return;
            }
        }

        //close the modal first
        this.setState({isVisible: false});

        try {
            this.setState({submitting: true});
            const response = await API.API_Calls.Authentication.executeYakeenConsumerVerification(sendData);

            if (response.withError === true) {
                this.props.SetToast(API.getErrorMessage(response.errorCode), 'danger');
                //stop loader and unmount component
                this.setState({submitting: false}, () => {
                    this.props.close();
                });
            } else {
                this.props.SetToast(t('authentication.messages.13'), 'success');
                //stop loader and unmount component
                this.setState({submitting: false}, () => {
                    this.props.close(true);
                });
            }

        } catch (e) {
            this.props.SetToast(API.getErrorMessage(e.errorCode, e), 'danger');
            //stop loader and unmount component
            this.setState({submitting: false}, () => {
                this.props.close();
            });
        }


    };

    render() {
        const {t, UserDetails} = this.props;
        const type = Util.Functions.GetIDType(UserDetails.poiNumber);
        let headerText = '';
        let messageText = '';
        if (type === Util.Constants.POI_TYPES.IQAMA) {
            headerText = t('authentication.dateOfBirth');
            messageText = t('authentication.messages.12');
        } else {
            headerText = t('authentication.expiryDate');
            messageText = t('authentication.messages.19');
        }
        return (
            <>
                <SliderModal isModal={false} heightSizes={[Util.Functions.GetDeviceDimensions().height]}
                             selectedHeightIndex={1}>
                    <Pages_DateSelection pageHeader={headerText}
                                         message={messageText}
                                         onClose={this.onClose} onSubmit={this.onSubmit}/>
                </SliderModal>
                <Loader visible={this.state.submitting}/>
            </>
        );
    }
}


const mapActionToProps = (dispatch) => {
    return bindActionCreators({SetToast, SetLoginStatus}, dispatch);
};

const mapStateToProps = ({UserDetails}: ReducerTypes) => {
    return ({UserDetails});
};

export default connect(mapStateToProps, mapActionToProps)(withTranslation()(Registration_YakeenVerification));
