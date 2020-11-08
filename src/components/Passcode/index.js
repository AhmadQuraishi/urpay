// @flow
import * as React from 'react';
import {Animated, Dimensions, View} from 'react-native';
import style from './style';
import Text from "../Text";
import {AppHeader} from "../AppHeader";
import {Loader} from "../Loader";
import type {PasscodeType} from "../../util/types";
import PasscodeAnimationsFields from "../Passcode.AnimationField";
import {AppStyles} from "../../App.style";
import PageContainer from "../PageContainer";


type State = {
    showOTPFields: boolean,
    submitting: boolean,
};


class Passcode extends React.Component<PasscodeType, State> {
    static defaultProps:* = {
        animationStart: 'right'
    };
    _screenWidth = Dimensions.get('window').width;
    _screenHeight = Dimensions.get('window').height;
    _animationValue = new Animated.Value(0);
    _animationTime = 500;

    _inputField = React.createRef();

    constructor(props:PasscodeType) {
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
                <PageContainer bgColor={AppStyles.primary_color_2}>
                    <View style={style.textContainer}>
                        <Text size={12} weight={'regular'} style={style.header}>VERIFICATION CODE</Text>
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
