// @flow
import * as React from 'react';
import {Animated, Dimensions, View, TouchableOpacity} from 'react-native';
import style from './style';
import Text from '../Text';
import {OTPInputField} from './OTPInputField';
import {AppHeader} from '../AppHeader';
import {Loader} from '../Loader';
import PageContainer from '../PageContainer';
import {AppStyles} from '../../App.style';
import {GradientContainer} from '../GradientContainer';
import Icon from '../Icons';
import LinearGradient from 'react-native-linear-gradient';
import {Util} from '../../util';


type OTPComponentType = {
    title: string,
    message: string,
    submitting: boolean,
    onSubmit: (otp: string)=>Promise<{}>,
    animationStart: 'bottom' | 'right',
    isPage: boolean,
    autoFocus: boolean,
    resendAction: ()=>void,
    close: ()=>void,
    setForceResend: ()=>void,
    forceResend: boolean
}
type State = {
    showOTPFields: boolean,
};

class OTP extends React.Component<OTPComponentType, State> {
    static defaultProps = {
        title: 'VERIFICATION CODE',
        message: '',
        animationStart: 'right',
        submitting: false,
        isPage: true,
        autoFocus: true,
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
        };
    }


    componentDidMount(): * {
        this._animationValue.setValue(0);
        Animated.timing(this._animationValue, {
            toValue: 1,
            duration: this._animationTime,
            useNativeDriver: true,
        }).start(() => {
            this.setState({showOTPFields: true});
        });
    }


    close = () => {
        this.setState({showOTPFields: false});
        Animated.timing(this._animationValue, {
            toValue: 0,
            duration: this._animationTime,
            useNativeDriver: true,
        }).start(() => {
            this.props.close();
        });
    };


    render() {
        if (this.props.isPage === false) {
            return (
                <View>
                    <View style={style.textContainer}>
                        <Text size={10} color={'red'} weight={'regular'} style={style.header}>{this.props.title}</Text>
                        <Text size={5} weight={'regular'}
                              style={[style.message]}>
                            {
                                this.props.message
                            }
                        </Text>
                    </View>

                    {
                        this.state.showOTPFields &&
                        <OTPInputField autoFocus={this.props.autoFocus} setForceResend={this.props.setForceResend} forceResend={this.props.forceResend}
                                       onSubmit={this.props.onSubmit} count={4} resendAction={this.props.resendAction}
                                       ref={this.otpFieldsRef}/>
                    }
                </View>
            );
        }
        return (
            <GradientContainer colors={AppStyles.gradiant_color_1} style={{flex: 1, padding: 0}}>

                <TouchableOpacity style={{zIndex: 10, marginTop: 30, marginLeft: 15}} onPress={this.close}>
                    <Icon name={'Back'} width={30} height={30}
                          fill={'white'}
                    />
                </TouchableOpacity>

                <PageContainer bgColor={'transparent'} withPadding={true} style={{paddingTop: 80, marginTop: -60}}>

                    <Icon name={'Verification'} width={40} height={60}
                          style={{alignSelf: 'center', marginBottom: 40}}
                          fill={'blue'}/>
                    <Icon name={'FillBackGround'} width={this._screenWidth} height={this._screenHeight}
                          style={{position: 'absolute', left: 0, bottom: 0}}
                          fill={AppStyles.base_color_10}/>
                    <View style={{
                        alignSelf: 'center', width: '100%', borderRadius: 15,
                        paddingHorizontal: 15, backgroundColor: AppStyles.base_color_10,
                        shadowColor: AppStyles.base_color_1,
                        shadowOffset: {width: 0, height: 1},
                        shadowOpacity: 0.5,
                        shadowRadius: 5,
                        elevation: 2,
                    }}>
                        <View style={style.textContainer}>
                            <Text size={12} weight={'regular'} style={style.header}>{this.props.title}</Text>
                            <Text size={5} weight={'regular'}
                                  style={[style.message]}>
                                {
                                    this.props.message
                                }
                            </Text>
                        </View>

                        {this.state.showOTPFields &&
                        <OTPInputField setForceResend={this.props.setForceResend} forceResend={this.props.forceResend}
                                       onSubmit={this.props.onSubmit} count={4} resendAction={this.props.resendAction}
                                       ref={this.otpFieldsRef}/>}
                    </View>
                </PageContainer>
                <Loader visible={this.props.submitting}/>
            </GradientContainer>
        );
    };
};


export default OTP;
