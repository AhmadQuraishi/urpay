import React from 'react';
import {View, TouchableOpacity, ImageBackground,Image} from 'react-native';
import Text from '../Text';
import style from './style';
import Icon from '../Icons'
import {AppStyles} from '../../App.style';

type Props = {
    style?: *,
    onPress: ()=>void,
    cardNum: string,
    expireyDate: string,
    cardHolderName: string,
    securityCode: string,
    image: string,
}

const CardNew = (props: Props) => {
    const {style: customStyle} = props;
    const date = (val) => {

        if (props.expireyDate) {
            let date = new Date(props.expireyDate);
            let mm = date.getMonth() + 1;
            let yyyy = date.getFullYear().toString();

            if (mm < 10) {
                mm = '0' + mm;
            }

            return mm + '/' + yyyy.substring(2, 4);
        }


    };

    return (
        <TouchableOpacity onPress={() => {
        }}>
            <View style={style.touchable}>
                <ImageBackground source={require('../../assets/img/1-BGFull-b.svg')}
                                 style={{}} imageStyle={{}}>
                    <Icon name={"GrayBar"} fill={"white"} height={"10%"} width={"100%"} style={{marginTop:"8%"}}/>
                    <View style={{alignItems:"flex-end",}}>
                    <Icon name={"Contactless"} fill={"white"} height={"15%"} width={"15%"} style={{marginTop:"7%",}}/>
                        <Icon name={"Line"} fill={"white"}  height={"25%"} width={"25%"} style={{marginTop:"7%",postion:"absolute"}}/>
                        <Text size={8} weight={'bold'} style={style.cardNumber}>
                            {
                                props.cardNum.split('').map((num, index) => {
                                    if ((index + 1) % 4 === 0) {
                                        return (<>{num + ' ' + '\n'}</>)

                                    }
                                    return num;
                                })
                            }

                        </Text>
                    </View>


                    <View style={style.card}>
                        {/*<View style={style.icon}>*/}

                        {/*</View>*/}
                        {/*                   <View style={style.sim}>*/}

                        {/*                   </View>*/}
                        {/*                   <View style={style.cardHolderSig}>*/}
                        {/*                       <Text size={0} weight={"bold"} style={style.cardHolderName}>*/}
                        {/*                               {"Authorized Signature"}*/}
                        {/*                       </Text>*/}
                        {/*                       <View style={style.signature}></View>*/}
                        {/*                   </View>*/}
                        <View style={style.cardHolderName}>
                            {/*<Text size={0} weight={'bold'} style={style.cardHolderName}>*/}
                            {/*    {'Authorized Signature'}*/}
                            {/*</Text>*/}
                            {/*<View style={style.signature}></View>*/}
                            <Text size={0} weight={'normal'} style={style.cardHolderName}>
                                {props.cardHolderName}
                            </Text>
                        </View>
                        {/*<View style={style.cardNumberContainer}>*/}
                        {/*    <Text size={8} weight={'bold'} style={style.cardNumber}>*/}
                        {/*        {*/}
                        {/*            props.cardNum.split('').map((num, index) => {*/}
                        {/*                if ((index + 1) % 4 === 0) {*/}
                        {/*                    return (<>{num + ' ' + '\n'}</>)*/}

                        {/*                }*/}
                        {/*                return num;*/}
                        {/*            })*/}
                        {/*        }*/}

                        {/*    </Text>*/}
                        {/*</View>*/}
                        <View style={style.data}>
                            <View style={style.dateContainer}>
                                <View>
                                    <Text size={0} weight={'light'} style={style.expires}>
                                        {'EXP.'}
                                    </Text>
                                    <Text size={0} weight={'light'} style={style.expires}>
                                        {'DATE'}
                                    </Text
                                    ></View>
                                {/*                       <View>*/}
                                {/*<Text weight={"light"} >   </Text>*/}
                                {/*                       </View>*/}
                                <Text size={6} weight={'light'} style={style.data}>
                                    {props.expireyDate ? <>{date()}</> : null}
                                </Text>
                            </View>
                            {/*<View>*/}
                            {/*    <Text weight={"light"} >   </Text>*/}
                            {/*</View>*/}
                            <View style={style.dateContainer}>
                                <View>
                                    <Text size={0} weight={'light'} style={style.expires}>
                                        {'SECURITY'}
                                    </Text>
                                    <Text size={0} weight={'light'} style={style.expires}>
                                        {'CODE'}
                                    </Text>
                                </View>
                                <View>
                                    <Text weight={'light'}> </Text>
                                </View>
                                <Text size={6} weight={'light'} style={style.data}>
                                    {props.securityCode}
                                </Text>
                            </View>
                        </View>

                    </View>
                </ImageBackground>
            </View>
        </TouchableOpacity>
    );


};


export default CardNew;
