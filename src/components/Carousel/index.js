// @flow
import * as React from 'react';
import {Animated, Dimensions, Image, ScrollView, View} from 'react-native';
import style from './style';
import Text from "../Text";
import StandardButton from "../buttons/Button";

type Props = {
    height: string | number,
    data: Array<{ img: string, title: string, subTitle: string }>,
    background_color: string,
    indicatorColor: string,
    max_indicator_width: number,
    overlayOpacity: number,
    action: ()=>void,
};
type State = {
    currentIndex: number,
    effectedStep: number,
};

class Carousel extends React.Component<Props, State> {
    static defaultProps = {
        indicatorColor: '#fff',
        max_indicator_width: 20,
        overlayOpacity: 0.3,
    };
    scrollRef = React.createRef();
    _deviceWidth = Dimensions.get('window').width;
    _deviceHeight = Dimensions.get('window').height;
    _animatedValue = new Animated.Value(0);

    constructor(props) {
        super(props);
        this.state = {
            currentIndex: 0,
            effectedStep: 1,
        };
    }

    shouldComponentUpdate(nextProps: Props, nextState: State, nextContext: *): boolean {
        if (nextProps.images !== this.props.images || nextState.currentIndex !== this.state.currentIndex || nextState.effectedStep !== this.state.effectedStep) {
            return true;
        }
        return false;
    }

    onScrollEnd = (event) => {
        if(event && event.nativeEvent && event.nativeEvent.targetContentOffset) {
            const currentPosition = parseInt(event.nativeEvent.targetContentOffset.x) / parseInt(this._deviceWidth);
            this.setState({currentIndex: currentPosition});
        }

    };

    onScroll = (event) => {
        const offset = event.nativeEvent.contentOffset.x;
        if (offset > this._deviceWidth * this.state.currentIndex) {
            this.setState({effectedStep: this.state.currentIndex + 1});
        } else {
            this.setState({effectedStep: this.state.currentIndex - 1});
        }
        this._animatedValue.setValue(Math.abs(offset - (this._deviceWidth * this.state.currentIndex)));
    };

    animationEffect = (index) => {
        if (index === this.state.currentIndex) {
            return this._animatedValue.interpolate({
                inputRange: [0, this._deviceWidth],
                outputRange: [this.props.max_indicator_width, 8],
            });
        } else if (index === this.state.effectedStep) {
            return this._animatedValue.interpolate({
                inputRange: [0, this._deviceWidth],
                outputRange: [8, this.props.max_indicator_width],
            });
        } else {
            return 8;
        }
    };

    animationEffectColor = (index) => {
        if (index === this.state.currentIndex) {
            return this._animatedValue.interpolate({
                inputRange: [0, this._deviceWidth],
                outputRange: [1, 0.7],
            });
        } else if (index === this.state.effectedStep) {
            return this._animatedValue.interpolate({
                inputRange: [0, this._deviceWidth],
                outputRange: [0.7, 1],
            });
        } else {
            return 0.7;
        }
    };

    render() {
        return (
            <View style={style.mainPageContainer}>
                <View style={[{height: this._deviceHeight * 0.7}]}>
                    <ScrollView disableIntervalMomentum={true} pagingEnabled={true} horizontal={true}
                                scrollEventThrottle={16} showsHorizontalScrollIndicator={false}
                                directionalLockEnabled={true} onScrollEndDrag={this.onScrollEnd}
                                onScroll={this.onScroll}>
                        {
                            this.props.data.map((dt, index) => {
                                return (
                                    <View style={{flexDirection: 'column'}}
                                          key={index}>
                                        <View style={{
                                            width: this._deviceWidth,
                                            flex: 1,
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            overflow: 'hidden'
                                        }}>
                                            {/*<View style={{*/}
                                            {/*    position: 'absolute',*/}
                                            {/*    top: 0,*/}
                                            {/*    left: 0,*/}
                                            {/*    width: '100%',*/}
                                            {/*    height: '100%',*/}
                                            {/*    backgroundColor: '#000',*/}
                                            {/*    opacity: this.props.overlayOpacity,*/}
                                            {/*    zIndex: 1,*/}
                                            {/*}}/>*/}

                                            <Image source={require('../../assets/img/sliderBG.png')}
                                                   resizeMode={'cover'}
                                                   style={[{
                                                       width: this._deviceWidth + 100,
                                                       position: 'absolute',
                                                       top: 30,
                                                   }, index % 2 === 0 ? {left: -100} : {
                                                       right: -100,
                                                       transform: [{rotate: '300deg'}]
                                                   }]}/>
                                            <Image source={dt.img}
                                                   style={{height: 250, width: 250, left: 10, alignSelf: 'center'}}
                                                   resizeMode={'contain'}/>

                                        </View>
                                        <View style={style.textContainer}>
                                            <Text weight={'regular'} style={style.title}>No Hassle Payment</Text>
                                            <Text style={style.subTitle}>Conveniently make payment for product and
                                                services</Text>
                                        </View>
                                    </View>
                                );
                            })
                        }
                    </ScrollView>
                </View>
                <View style={style.indicatorContainer}>
                    {
                        this.props.data.map((x, index) => {
                            return (
                                <Animated.View key={index} style={{
                                    width: this.animationEffect(index),
                                    height: 5,
                                    borderRadius: 6,
                                    backgroundColor: this.props.indicatorColor,
                                    opacity: this.animationEffectColor(index),
                                    marginLeft: 3,
                                }}/>);
                        })
                    }
                </View>
                <StandardButton label={'Get Started'} action={this.props.action} style={style.getStartedButt}
                                withShadow={true}
                                fontStyle={style.getStartedFont} color={"primary"} shape={"round"}/>
            </View>
        );
    };
};


export default Carousel;
