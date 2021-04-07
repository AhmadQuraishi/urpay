// @flow
import * as React from 'react';
import {View, Image, ScrollView, Animated} from 'react-native';
import style from './style';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import {Indicator} from './indicator';
import Text from '../Text';
import Button from '../Button';

export type BannerType = {
    style: any,
    height: number,
    indicatorColor: string,
    items: {
        img: string,
        text1?: string,
        text2?: string,
        action?: { label: string, action: ()=>void },
        style?: any,
    }[]
};
export const Banner = (props: BannerType): * => {
    const yAnimatedValue = React.useRef(new Animated.Value(0)).current;

    return (
        <View style={[style.mainContainer, {height: props.height}]}>
            <ScrollView pagingEnabled={true} scrollEventThrottle={16} showsVerticalScrollIndicator={false}
                        onScroll={Animated.event([{nativeEvent: {contentOffset: {y: yAnimatedValue}}}])}>
                {
                    props.items.map((item, index) => (
                        <View key={index} style={[item.style, {height: props.height, width: '100%'}]}>
                            <Image source={{uri: item.img}} style={style.bgImg}/>
                            <View style={{marginTop: 'auto', alignItems: 'center', padding: 10}}>
                                <Text size={12} weight={'regular'} color={AppStyles.base_color_8}>
                                    Comparing to 2019 you paid
                                </Text>
                                <Text size={18} weight={'bold'} color={AppStyles.base_color_10}>
                                    16% less electricy
                                </Text>
                                <Button label={'Help me save money'} style={{width: '70%', marginTop: 10}}
                                        action={() => {
                                        }}/>
                            </View>
                        </View>
                    ))
                }
            </ScrollView>
            <Indicator animationVar={yAnimatedValue} length={props.items.length} {...props}/>
        </View>
    );
};

Banner.defaultProps = {
    height: 287,
    indicatorColor: '#fff',
};
