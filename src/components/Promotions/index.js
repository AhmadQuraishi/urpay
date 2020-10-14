// @flow
import * as React from 'react';
import {View, ScrollView, Image, Dimensions} from 'react-native';
import style from './style';
import Text from "../Text";

type Props = {
    promotions: Array<{ img: string, text_1: string, text_2: string }>
};
export const Promotions = (props: Props) => {

    return (
        <View style={style.mainContainer}>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} nestedScrollEnabled={true}>
                {
                    props.promotions.reverse().map((prom, index) => {
                        console.log('img: ', prom.img);
                        return (
                            <View style={style.insideContainer} key={index}>
                                <Image source={{uri: prom.img}} style={style.img} resizeMode={"cover"}/>
                                <View style={style.textContainer}>
                                    <Text style={style.text_1} numberOfLines={1}>{prom.text_1}</Text>
                                    <Text style={style.text_2} >{prom.text_2}</Text>
                                </View>
                            </View>
                        )
                    })
                }

            </ScrollView>
        </View>
    );
};
