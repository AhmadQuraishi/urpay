// @flow
import * as React from 'react';
import {Animated, Dimensions, View} from 'react-native';
import {connect} from "react-redux";
import {useNavigation, useRoute} from '@react-navigation/native';
import styles from './style';
import style from './index.scss';
import Text from "../../components/Text";
import {OTPInputField} from "./OTPInputField";
import {bindActionCreators} from "redux";
import {SetToast} from "../../redux.actions/setToast";
import type {ReducerTypes} from "../../redux.reducers";
import {AppStyles} from "../../App.style";
import {Util} from "../../util";
import {AppHeader} from "../../components/AppHeader";

type Props = {
    animationStart: 'bottom' | 'right',
    mobileNumber: string,
    walletNum: string,
    otpRef: string,
    close: ()=>void,
};
type State = {
    showOTPFields: boolean,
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
            // await ValidateOTP(this.props.mobileNumber, this.props.walletNum, value, this.props.otpRef);
            console.log('2222', value);
            if (isConfirmPage) {
                const originalPasscode = route.params.passcode;
                if (originalPasscode !== value) {
                    this.otpFieldsRef.current.clearFields();
                }
            } else {
                navigation.push('PasscodeConfirm', {passcode: value});
                this.otpFieldsRef.current.clearFields(false);
            }
        } catch (e) {
            this.otpFieldsRef.current.clearFields();
            this.props.SetToast(ErrorMessage(e).en, 'danger');
        }

    };

    render() {
        const {route} = this.props;
        const isConfirmPage = this.isConfirmPage();
        return (
            <>
                {
                    isConfirmPage ?
                        <AppHeader leftIcon={{icon: 'Back', action: this.goBack}}/>
                        : null
                }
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
                    {this.state.showOTPFields && <OTPInputField submit={this.onSubmit} ref={this.otpFieldsRef}/>}
                </View>
            </>
        );
    };
};


const mapActionToProps = (dispatch) => {
    return bindActionCreators({SetToast}, dispatch);
};
const mapStateToProps = ({UserDetails}: ReducerTypes) => {
    return ({UserDetails})
};

PasscodeContainer = connect(mapStateToProps, mapActionToProps)(PasscodeContainer)


const Passcode = (props) => {
    const route = useRoute();
    const navigation = useNavigation()
    return (<PasscodeContainer {...props} route={route} navigation={navigation}/>)
}

export default Passcode
