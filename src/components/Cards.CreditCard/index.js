// @flow
import * as React from 'react';
import {TouchableWithoutFeedback, View} from 'react-native';
import style from './style';
import LinearGradient from "react-native-linear-gradient";
import {AppStyles} from "../../App.style";
import Icon from "../Icons";
import Text from "../Text";


type Props = {
    type: 'VISA' | 'MADA' | 'MASTER',
    cardNum: string,
    userName: string,
    style?: any
};
export const Cards_CreditCard = (props: Props) => {
    return (
        <View style={[style.cardContainer, props.style]}>
            <LinearGradient colors={props.bgColor || AppStyles.gradiant_color_1} start={{x: 0, y: 1}} end={{x: 1, y: 0}}
                            style={[style.mainContainer]}>
                <Icon name={'CardBubbleLG'} width={150} height={'100%'}
                      style={{position: 'absolute', right: -5, top: -20, opacity: 0.2}}/>
                <Icon name={'CardBubbleLG'} width={200} height={220}
                      style={{position: 'absolute', right: -15, top: -35, opacity: 0.2}}/>

                <Icon name={'Visa'} width={40} height={40} style={{position: 'absolute', top: 0, right: 10}}
                      fill={'#fff'}/>
                <Icon name={'SIM'} width={50} height={50} style={{position: 'absolute', top: 20, left: 20}}
                      fill={'#000'}/>

                <View style={style.textContainer}>
                    <Text type={'h3-r'} style={style.cardNumber}>
                        {props.cardNum}
                    </Text>
                    <Text type={'h3-r'} style={style.name}>
                        {props.userName}
                    </Text>
                </View>
            </LinearGradient>
        </View>
    );
};

Cards_CreditCard.defaultProps = {
    userName: 'User Name',
    cardNum: '4111 1111 1111 1111'
}
