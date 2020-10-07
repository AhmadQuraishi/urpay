// @flow
import * as React from 'react';
import {Animated, Dimensions, View} from 'react-native';
import {connect} from "react-redux";
import {useRoute, useNavigation} from '@react-navigation/native';
import styles from './style';
import style from './index.scss';
import API from '../../API';
import Text from "../../components/Text";
import {OTPInputField} from "./OTPInputField";
import {bindActionCreators} from "redux";
import {ClearToast, SetToast} from "../../redux.actions/setToast";
import type {ReducerTypes} from "../../redux.reducers";
import {AppStyles} from "../../App.style";
import {Util} from "../../util";
import {AppHeader} from "../../components/AppHeader";
import {Loader} from "../../components/Loader";
import ErrorMessage from "../../API/_errorsMessages";
import SetUserDetails from "../../redux.actions/setUserDetails";

type Props = {
    animationStart: 'bottom' | 'right',
    mobileNumber: string,
    walletNum: string,
    otpRef: string,
    close: ()=>void,
};
type State = {
    showOTPFields: boolean,
    submitting: boolean,
};


class OTP_Container extends React.Component<Props, State> {
    static defaultProps = {
        animationStart: 'right'
    };
    _screenWidth = Dimensions.get('window').width;
    _screenHeight = Dimensions.get('window').height;
    _animationValue = new Animated.Value(0);
    _animationTime = 500;

    otpFieldsRef = React.createRef();

    constructor(props) {
        super(props);
        this.state = {
            showOTPFields: false,
            submitting: false,
        }
    }


    componentDidMount(): * {
        this._animationValue.setValue(0);
        Animated.timing(this._animationValue, {
            toValue: 1,
            duration: this._animationTime,
            useNativeDriver: true
        }).start(() => {
            this.setState({showOTPFields: true});
        });
    }


    close = () => {
        this.setState({showOTPFields: false});
        Animated.timing(this._animationValue, {
            toValue: 0,
            duration: this._animationTime,
            useNativeDriver: true
        }).start(() => {
            this.props.navigation.goBack();
        });
    };

    translateFun = () => {
        const {animationStart} = this.props;
        if (animationStart === 'bottom') {
            return ({
                translateY: this._animationValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [this._screenHeight, 0]
                })
            })
        } else if (animationStart === 'right') {
            return ({
                translateX: this._animationValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [this._screenWidth, 0]
                })
            })

        }
    };

    onSubmit = async (value: string) => {
        const {navigation, route} = this.props;
        this.setState({submitting: true});
        try {
            // await ValidateOTP(this.props.mobileNumber, this.props.walletNum, value, this.props.otpRef);
            if (value !== "1234") {
                this.otpFieldsRef.current.clearFields();
                this.props.SetToast("Wrong OTP", 'warning');
                this.setState({submitting: false});
            } else {
                const {params} = route
                if (params.found === false) {
                    this.otpFieldsRef.current.clearFields();
                    this.props.SetToast("Wrong OTP", 'warning');
                    this.setState({submitting: false});
                    return;
                }
                if (params.found === true) {
                    const response = await API.API_Calls.TierManage(null, this.props.UserDetails.poiNumber, params.expiry, this.props.UserDetails.walletNumber, params.userData);
                    const walletDts = await API.API_Calls.GetWalletDts(this.props.UserDetails.mobile, null, 'full');
                    this.props.SetUserDetails(walletDts);
                    this.setState({submitting: false});
                    this.props.navigation.navigate('KYC');
                    return;
                }else {
                    setTimeout(() => {
                        this.props.ClearToast();
                        navigation.navigate('Passcode', route.params);
                        this.setState({submitting: false});
                    }, 2000);
                }
            }
        } catch (e) {
            console.log(e);
            this.otpFieldsRef.current.clearFields();
            this.props.SetToast(ErrorMessage(e), 'danger');
            this.setState({submitting: false});
        }

    };

    render() {
        const {mobile} = this.props.route.params;
        return (
            <>
                <AppHeader headerText={""} leftIcon={{icon: "Back", action: this.close}}/>
                <View style={[style.mainContainer, {backgroundColor: AppStyles.bg_color_2}]}
                      keyboardShouldPersistTaps={'always'}>
                    {/*<StandardButton style={style.backIcon} action={this.close} color={'white'} width={20}*/}
                    {/*            icon={'back'}/>*/}
                    <View style={style.textContainer}>
                        <Text style={styles.header}>VERIFICATION CODE</Text>
                        <Text
                            style={[styles.message]}>
                            {`Please enter the 4 digit code sent to mobile number: ${mobile.substring(0, 2)}xxxxx${mobile.substring(mobile.length - 2, mobile.length)}`}
                        </Text>
                    </View>
                    {this.state.showOTPFields && <OTPInputField submit={this.onSubmit} ref={this.otpFieldsRef}/>}
                </View>
                <Loader visible={this.state.submitting}/>
            </>
        );
    };
};


const mapActionToProps = (dispatch) => {
    return bindActionCreators({SetToast, ClearToast, SetUserDetails}, dispatch);
};
const mapStateToProps = ({UserDetails}: ReducerTypes) => {
    return ({UserDetails})
};

OTP_Container = connect(mapStateToProps, mapActionToProps)(OTP_Container)


const OTP = (props) => {
    const route = useRoute();
    const navigation = useNavigation()
    return (<OTP_Container {...props} route={route} navigation={navigation}/>)
}

export default OTP
