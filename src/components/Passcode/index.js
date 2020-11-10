// @flow
import * as React from 'react';
import {Animated, Dimensions, View} from 'react-native';
import style from './style';
import Text from "../Text";
import {AppHeader} from "../AppHeader";
import {Loader} from "../Loader";
import PasscodeAnimationsFields from "../Passcode.AnimationField";
import {AppStyles} from "../../App.style";
import PageContainer from "../PageContainer";


export type Props = {
    title: string,
    message: string,
    submitting: boolean,
    onSubmit: (code: string)=>void,
    route: any,
    navigation: any,
    otpRef: any,
    close: ()=>void,
}

type State = {
    showOTPFields: boolean,
    submitting: boolean,
};


class Passcode extends React.Component<Props, State> {
    static defaultProps:* = {
        animationStart: 'right'
    };
    _screenWidth = Dimensions.get('window').width;
    _screenHeight = Dimensions.get('window').height;
    _animationValue = new Animated.Value(0);
    _animationTime = 500;

    _inputField = React.createRef();

    constructor(props:Props) {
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


    close:* = () => {
        this.setState({showOTPFields: false});
        Animated.timing(this._animationValue, {
            toValue: 0,
            duration: this._animationTime,
            useNativeDriver: true
        }).start(() => {
            this.props.close();
        });
    };



    render() {
        return (
            <>
                <AppHeader headerText={""} leftIcon={{icon: "Back", action: this.close}}/>
                <PageContainer bgColor={AppStyles.body_bg_color_1}>
                    <View style={style.textContainer}>
                        <Text size={12} weight={'regular'} style={style.header}>{this.props.title}</Text>
                        <Text size={5} weight={'regular'} type={'normal'} style={[style.message]}>
                            {this.props.message}
                        </Text>
                    </View>
                    {this.state.showOTPFields && <PasscodeAnimationsFields ref={this._inputField}  onSubmit={this.props.onSubmit}/>}
                </PageContainer>
                <Loader visible={this.state.submitting}/>
            </>
        );
    };
};


export default Passcode
