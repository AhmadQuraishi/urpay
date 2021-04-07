// @flow
import * as React from 'react';
import { Platform, TouchableOpacity, View } from "react-native";
import style from './style';
import LinearGradient from 'react-native-linear-gradient';
import {AppStyles} from '../../App.style';
import Icon from '../Icons';
import Text from '../Text';
import {Util} from '../../util';
import {CardDetails} from './cardDetails';
import Card from '../Card';
import {useTranslation} from 'react-i18next';

type Props = {
    type: 'VISA' | 'MADA' | 'MASTER',
    maskPan: string,
    img?: string,
    cardDetails?: { earned: number, renewedOn: string },
    onCardInformationPress: ()=>void,
    onDetailsPress?: ()=>void,
    cardNum: string,
    userName: string,
    style?: any,
};
export const Cards_CreditCard2 = (props: Props) => {
    const { t } = useTranslation();
    // const [expireyDate, setExpireyDate] = React.useState();


    React.useEffect(() => {

    }, []);
    const date = (val) => {

        if (props.cardDetails) {
            let date = new Date(props.cardDetails.renewedOn);
            let mm = date.getMonth() + 1;
            let yyyy = date.getFullYear().toString();

            if (mm < 10) {
                mm = "0" + mm;
            }

            return mm + "/" + yyyy.substring(2, 4);
        }


    };
    const renderCardType = () => {
        const { cardNum } = props;
        const icon = Util.Functions.RenderCardTypeIcon(cardNum);
        if (icon) {
            return (
              <View style={{ position: "absolute", top: 0, left: 10 }}>
                  {
                      icon
                  }
              </View>
            );
        } else {
            return null;
        }
    };

    return (
        <View>
            <View style={[style.cardContainer, props.style]}>
                <LinearGradient colors={props.bgColor || AppStyles.gradiant_color_1} start={{x: 0, y: 1}}
                                end={{x: 1, y: 0}}
                                style={[style.mainContainer]}>
                    <Icon name={'CardBubbleLG'} width={150} height={'100%'}
                          style={{position: 'absolute', right: -5, top: -20, opacity: 0.2}}/>
                    <Icon name={'CardBubbleLG'} width={200} height={220}
                          style={{position: 'absolute', right: -15, top: -35, opacity: 0.2}}/>

                    {
                        renderCardType()
                    }
                    <View style={{position: 'absolute', top: 10, right: 10}}>
                        <Text style={style.maskPan}>{props.maskPan}</Text>
                    </View>
                    <Icon name={'SIM'} width={50} height={50} style={{position: 'absolute', top: 30, left: 20}}
                          fill={'#000'}/>

                    <View style={style.textContainer}>
                        <View style={style.dateContainer}>
                            <View>
                                <Text size={0.1} weight={"bold"} style={style.cardNumber}>
                                    {"EXPIRES"}
                                </Text>
                                <Text size={0.1} weight={"bold"} style={style.cardNumber}>
                                    {"END OF"}
                                </Text
                                ></View>
                            <View></View>
                            <Text size={0.1} weight={"bold"} style={style.cardNumber}>
                                {props.cardDetails ? <>{date(props.cardDetails.renewedOn)}</> : null}
                            </Text>
                        </View>
                        <Text size={3} style={style.name}>
                            {props.userName}
                        </Text>
                    </View>
                </LinearGradient>
            </View>
            {
                props.cardDetails ? (
                    <View>
                        <TouchableOpacity onPress={props.onDetailsPress} style={{ top:Platform.OS==="ios"?170:0,marginTop:Platform.OS==="ios"?0:40}}>
                            <View style={style.centerTab}>
                                <Card style={style.cardTab}>
                                    <Text style={style.tabText}>{t("general.cardInformation")}</Text>
                                    <Icon name={"RightArrow"} width={10} height={10}
                                          fill={AppStyles.base_color_2} style={style.icon} />
                                </Card>
                            </View>
                        </TouchableOpacity>
                        <CardDetails cardDetails={props.cardDetails} />
                    </View>
                ) : null
            }

        </View>
    );
};

Cards_CreditCard2.defaultProps = {
    userName: 'User Name',
    cardNum: '4111 1111 1111 1111',
};
