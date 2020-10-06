// @flow
import * as React from 'react';
import {Animated, Dimensions, View} from 'react-native';
import {connect} from "react-redux";
import {useNavigation, useRoute} from '@react-navigation/native';
import AsyncStorage from '@react-native-community/async-storage';
import * as Keychain from 'react-native-keychain';
import styles from './style';
import style from './index.scss';
import API from '../../API';
import Text from "../../components/Text";
import {OTPInputField} from "./OTPInputField";
import {bindActionCreators} from "redux";
import {SetToast} from "../../redux.actions/setToast";
import type {ReducerTypes} from "../../redux.reducers";
import {AppStyles} from "../../App.style";
import {Util} from "../../util";
import {AppHeader} from "../../components/AppHeader";
import {Loader} from "../../components/Loader";
import SetUserDetails from "../../redux.actions/setUserDetails";
import {LOGIN_STATUS, SetLoginStatus} from "../../redux.actions/setLoginStatus";
import {_OnSubmit_EnableBio, _OnSubmit_Login, _OnSubmit_Registration} from "./_onSubmit";
import AnimationsFields from "../../components/AnimationFields";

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


class PasscodeContainer extends React.Component<Props, State> {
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

        console.log(this.props.route);
        // const isComingFromConfirmPage = this.props.route.params.isGoBack === true;
        // if(isComingFromConfirmPage){
        //     this.otpFieldsRef.current.clearFields();
        // }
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
            this.props.close();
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

    goBack = () => {
        this.props.navigation.navigate("Passcode", {isGoBack: true});
    }

    isConfirmPage = () => {
        const {route} = this.props;
        console.log(route.name);
        return route.name === 'PasscodeConfirm';
    }

    onSubmit = async (value: string) => {
        const {navigation, route} = this.props;
        const isConfirmPage = this.isConfirmPage();
        try {
            //check if the user is trying to login not register
            if (route.name === 'LoginWithCamera' || (route.params && route.params.type === 'login')) {
                this.setState({submitting: true});
                //modal open from login page.
                try {
                    const walletDetails = await _OnSubmit_Login(route, value);
                    this.props.SetUserDetails(walletDetails);
                    this.props.SetLoginStatus(LOGIN_STATUS.USER_LOGGED_IN);
                } catch (e) {
                    this.props.SetToast(API.HandleErrorMessages(e), "warning");
                    this.otpFieldsRef.current.clearFields(true);
                    this.setState({submitting: false});
                }
            } else if (route.name === "Profile") {
                try {
                    this.setState({submitting: true});
                    const mobile = this.props.UserDetails.mobile;
                    const walletDts = await _OnSubmit_EnableBio(mobile, value, this.props.UserDetails);
                    this.props.SetUserDetails(walletDts);
                    this.setState({submitting: false});
                    if (typeof this.props.close === 'function') {
                        this.props.close();
                    }
                } catch (e) {
                    this.otpFieldsRef.current.clearFields(true);
                    this.setState({submitting: false});
                    this.props.SetToast(API.HandleErrorMessages(e), "warning");


                }
            } else if (isConfirmPage) {
                this.setState({submitting: true});
                //in case of registration
                const {matched, walletDts} = await _OnSubmit_Registration(route, value);
                if (matched === false) {
                    this.setState({submitting: false});
                    this.otpFieldsRef.current.clearFields(false);
                    this.props.SetToast('Passcodes are not matching', "warning");
                } else {
                    this.props.SetUserDetails(walletDts);
                    this.setState({submitting: false});
                    navigation.navigate('EnableBio', {password: value});
                }
            } else {
                navigation.push('PasscodeConfirm', {passcode: value, ...route.params});
                this.otpFieldsRef.current.clearFields(false);
            }
        } catch (e) {
            console.log(e);
            this.otpFieldsRef.current.clearFields();
            this.props.SetToast(ErrorMessage(e), 'danger');
        }

    };

    showBackButt = () => {
        const {route} = this.props;
        if(this.isConfirmPage()){
            return ({icon:'Back',action:this.goBack})
        }
        if(route.name === "Profile"){
            return ({icon:'Back',action:this.props.close})
        }
        if (route.name === 'LoginWithCamera'){
            return ({icon:'Back',action:this.props.close})
        }
        if(route.params && route.params.type === 'login'){
            return ({icon:'Back',action:()=>{this.props.navigation.navigate('Login')}})
        }
        return ({icon:null,action:this.goBack})
    }

    render() {
        const {route} = this.props;
        const isConfirmPage = this.isConfirmPage();

        return (
            <>
                <AppHeader leftIcon={this.showBackButt()}/>
                <View style={[style.mainContainer, {backgroundColor: AppStyles.bg_color_2}]}
                      keyboardShouldPersistTaps={'always'}>
                    {/*<StandardButton style={style.backIcon} action={this.close} color={'white'} width={20}*/}
                    {/*            icon={'back'}/>*/}
                    <View style={style.textContainer}>
                        <Text style={styles.header}>
                            {
                                isConfirmPage ? "CONFIRM PASSCODE" : "ENTER PASSCODE"
                            }
                        </Text>
                        <Text style={[styles.message]}>
                            Please enter your passcode
                        </Text>
                    </View>
                    {this.state.showOTPFields &&
                    <AnimationsFields count={4} onSubmit={this.onSubmit} ref={this.otpFieldsRef}/>}
                </View>
                <Loader visible={this.state.submitting}/>
            </>
        );
    };
};


const mapActionToProps = (dispatch) => {
    return bindActionCreators({SetToast, SetUserDetails, SetLoginStatus}, dispatch);
};
const mapStateToProps = ({UserDetails}): * => {
    return ({UserDetails})
};

PasscodeContainer = connect(mapStateToProps, mapActionToProps)(PasscodeContainer)


const Passcode = (props) => {
    const route = useRoute();
    const navigation = useNavigation()
    return (<PasscodeContainer {...props} route={route} navigation={navigation}/>)
}

export default Passcode
