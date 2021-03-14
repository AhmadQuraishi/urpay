// @flow
import * as React from 'react';
import {Animated, Dimensions, View,TouchableOpacity} from 'react-native';
import style from './style';
import Text from '../Text';
import {AppHeader} from '../AppHeader';
import {Loader} from '../Loader';
import PasscodeAnimationsFields from '../Passcode.AnimationField';
import {AppStyles} from '../../App.style';
import PageContainer from '../PageContainer';
import {GradientContainer} from '../GradientContainer';


export type Props = {
    title: string,
    message: string,
    forgotPasswordLabel: string,
    submitting: boolean,
    onSubmit: (code: string)=>void,
    close: ()=>void,
    forgotPasswordVisable:boolean,
    forgotPasswordAction:()=>void
}

type State = {
    showOTPFields: boolean,
};


class Passcode extends React.Component<Props, State> {
    static defaultProps: * = {
        animationStart: 'right',
    };
    _screenWidth = Dimensions.get('window').width;
    _screenHeight = Dimensions.get('window').height;
    _animationValue = new Animated.Value(0);
    _animationTime = 500;

    _inputField = React.createRef();

    constructor(props: Props) {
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


    close: * = () => {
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
        return (
            <GradientContainer colors={AppStyles.gradiant_color_1} style={{flex: 1}}>
                <AppHeader headerText={''} leftIcon={{icon: 'Back', action: this.close}}
                           style={{backgroundColor: 'transparent'}}/>
                <PageContainer bgColor={'transparent'}>
                    <View style={style.textContainer}>
                        <Text size={12} weight={'regular'} style={style.header}>{this.props.title}</Text>
                        <Text size={5} weight={'regular'} type={'normal'} style={[style.message]}>
                            {this.props.message}
                        </Text>
                    </View>
                    {this.state.showOTPFields &&
                    <PasscodeAnimationsFields ref={this._inputField} onSubmit={this.props.onSubmit}/>}
                    {this.props.forgotPasswordVisable&&
                    <TouchableOpacity style={{marginTop:200}} onPress={this.props.forgotPasswordAction}>
                        <Text weight={"bold"} size={5} style={style.forgot}>
                            {this.props.forgotPasswordLabel}
                        </Text></TouchableOpacity>}
                </PageContainer>
                <Loader visible={this.props.submitting}/>
            </GradientContainer>
        );
    };
};


export default Passcode;
