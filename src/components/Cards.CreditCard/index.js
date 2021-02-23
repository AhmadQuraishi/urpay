// @flow
import * as React from 'react';
import {TouchableOpacity, View, Image} from 'react-native';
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
    img?: string,
    imgType: 'static' | 'url',
    cardDetails?: { earned: number, renewedOn: string },
    onDetailsPress?: ()=>void,
    cardNum: string,
    userName: string,
    style?: any
};
export const Cards_CreditCard = (props: Props) => {
    const {t} = useTranslation();
    const renderCardType = () => {
        const {cardNum} = props;
        const icon = Util.Functions.RenderCardTypeIcon(cardNum, undefined, undefined, props.type);
        if (icon) {
            return (
                <View style={{position: 'absolute', top: 0, right: 10}}>
                    {
                        icon
                    }
                </View>
            );
        } else {
            return null;
        }
    };

    const renderCardBgImg = () => {
        if (props.img) {
            if (props.imgType === 'static') {
                return <Image source={props.img}
                              style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%'}}/>;
            } else {
                return <Image source={{uri: props.img}}
                              style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%'}}/>;
            }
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
                    {
                        renderCardBgImg()
                    }

                    <Icon name={'CardBubbleLG'} width={150} height={'100%'}
                          style={{position: 'absolute', right: -5, top: -20, opacity: 0.2}}/>
                    <Icon name={'CardBubbleLG'} width={200} height={220}
                          style={{position: 'absolute', right: -15, top: -35, opacity: 0.2}}/>

                    {
                        renderCardType()
                    }

                    <Icon name={'SIM'} width={50} height={50} style={{position: 'absolute', top: 20, left: 20}}
                          fill={'#000'}/>

                    <View style={style.textContainer}>
                        <Text size={7} weight={'bold'} style={style.cardNumber}>
                            {
                                props.cardNum.split('').map((num, index) => {
                                    if ((index + 1) % 4 === 0) {
                                        return num + ' ';
                                    }
                                    return num;
                                })
                            }
                        </Text>
                        <Text size={3} style={style.name}>
                            {props.userName}
                        </Text>
                    </View>
                </LinearGradient>
            </View>
            {
                props.cardDetails ? (<TouchableOpacity onPress={props.onDetailsPress}><View><TouchableOpacity>
                        <View style={style.centerTab}><Card style={style.cardTab}>
                            <Text style={style.tabText}>{t('general.cardInformation')}
                            </Text>
                            <Icon name={'RightArrow'} width={10} height={10}
                                  fill={AppStyles.base_color_2} style={style.icon}/>
                        </Card></View></TouchableOpacity>
                        <CardDetails cardDetails={props.cardDetails}/>
                    </View></TouchableOpacity>
                ) : null}

        </View>
    );
};

Cards_CreditCard.defaultProps = {
    userName: 'User Name',
    cardNum: '',
};
