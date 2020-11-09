// @flow
import * as React from 'react';
import {View, ScrollView, TouchableOpacity, Image} from 'react-native';
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import {AppStyles} from "../../App.style";
import Card from "../../components/Card";


type Props = {};
const config = [
    {
        header: 'My Alrajhi Account',
        description: 'Add Money to your wallet via your Alrajhi Account',
        icons: [{name: 'Alrajhi'}]
    },
    {
        header: 'Apple Pay',
        description: 'Add Money to your wallet via Apple Pay',
        icons: [{name: 'ApplePay', color: '#000'}]
    },
    {
        header: 'Debit / Credit Card',
        description: 'No fee, quick and easy steps!',
        icons: [{name: 'Visa'}, {name: 'Mastercard'}]
    },
    {
        header: 'Bank Transfer',
        description: 'Transfer money from your Bank account to your wallet',
        icons: [{}]
    }
]
export const TopupList: * = (props: Props): * => {
    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const creditCard = React.useCallback(() => {
        props.navigation.push('TopupEnterAmount');
    }, []);
    return (
        <>
            <AppHeader headerText={'Add Money'} leftIcon={{icon: 'Back', action: goBack}}/>
            <View style={style.mainContainer}>
                <ScrollView contentContainerStyle={{padding: 15}}>
                    <Text size={5} weight={'light'} style={style.topText}>Add Money by one of the following
                        methods:</Text>
                    {
                        config.map((card, index) => {
                            return (
                                <Card key={index} style={style.cardContainer} onPress={creditCard}>
                                    <Text size={5} weight={'regular'} style={style.header}>{card.header}</Text>
                                    <Text size={4} weight={'light'} style={style.description}>{card.description}</Text>
                                    <View style={style.iconContainer}>
                                        {
                                            card.icons.map((icon, index) => {
                                                if (icon.name === 'Alrajhi') {
                                                    return (
                                                        <Image key={index}
                                                               source={require('../../assets/img/blue_logo.png')}
                                                               style={{width: 20, height: 20}} resizeMode={'contain'}/>
                                                    )
                                                } else {
                                                    return (
                                                        <Icon key={index} name={icon.name} width={30} height={30}
                                                              fill={icon.color || AppStyles.icon_color_1}
                                                              style={{marginLeft: 10}}/>
                                                    )
                                                }

                                            })
                                        }
                                    </View>
                                </Card>

                            )
                        })
                    }
                </ScrollView>
            </View>
        </>
    );
};
