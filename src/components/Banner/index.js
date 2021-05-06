// @flow
import * as React from 'react';
import {View, Image, ScrollView, Animated} from 'react-native';
import style from './style';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {Indicator} from './indicator';
import Text from '../Text';
import Button from '../Button';
import {GradientContainer} from '../GradientContainer';

export type BannerType = {
    style: any,
    height: number,
    width?: number,
    indicatorColor?: string,
    items: {
        bg: string,
        bgType: 'img' | 'color',
        text1?: string,
        text2?: string,
        action?: { label: string, action: ()=>void },
        style?: any,
    }[]
};
export const Banner = (props: BannerType): * => {
    const yAnimatedValue = React.useRef(new Animated.Value(0)).current;
    const xAnimatedValue = React.useRef(new Animated.Value(0)).current;
    const [componentWidth, setComponentWidth] = React.useState(null);

    //set component width to match parent container
    const onLayout = ({nativeEvent}) => {
        setComponentWidth(nativeEvent.layout.width);
    };


    const onScrollAnimationHandler = Animated.event([{
        nativeEvent: {
            contentOffset: {
                y: yAnimatedValue,
                x: xAnimatedValue,
            },
        },
    }], {useNativeDriver: false});
    return (
        <View onLayout={onLayout} style={[style.mainContainer, {height: props.height}]}>
            <ScrollView pagingEnabled={true} scrollEventThrottle={16} showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false} horizontal={Util.Functions.IsIOS() === false}
                        onScroll={onScrollAnimationHandler}>
                {
                    componentWidth === null ? null
                        :
                        props.items.map((item, index) => (
                            <View key={index} style={[item.style, {height: props.height, width: componentWidth}]}>
                                {
                                    item.bgType === 'img' && <Image source={{uri: item.bg}} style={style.bgImg}/>
                                }
                                {
                                    item.bgType === 'color' && <GradientContainer colors={item.bg} style={style.bgImg}/>
                                }
                                <View style={{
                                    marginTop: 'auto',
                                    alignItems: 'center',
                                    paddingVertical: 10,
                                    flexWrap: 'wrap',
                                    paddingHorizontal: 40,
                                }}>
                                    <Text size={12} weight={'regular'} style={{textAlign: 'center', marginBottom: 10}}
                                          color={AppStyles.base_color_8}>
                                        {item.text1}
                                    </Text>
                                    <Text size={10} weight={'bold'} style={{textAlign: 'center'}}
                                          color={AppStyles.base_color_10}>
                                        {item.text2}
                                    </Text>
                                    <Button label={'Help me save money'} style={{marginTop: 10}}
                                            action={() => {
                                            }}/>
                                </View>
                            </View>
                        ))
                }
            </ScrollView>
            <Indicator animationVar={Util.Functions.IsIOS() === false ? xAnimatedValue : yAnimatedValue}
                       length={props.items.length} {...props}/>
        </View>
    );
};

Banner.defaultProps = {
    height: 287,
    indicatorColor: '#fff',
};
