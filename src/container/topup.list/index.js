// @flow
import * as React from 'react';
import {View, ScrollView, TouchableOpacity, Image} from 'react-native';
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import {AppStyles} from "../../App.style";


type Props = {};
const config = [
    {
        header: 'My Alrajhi Account',
        description: 'Add Money to your wallet via your Alrajhi Account',
        icons: ['Alrajhi']
    },
    {
        header: 'Apple Pay',
        description: 'Add Money to your wallet via Apple Pay',
        icons: ['ApplePay']
    },
    {
        header: 'Debit / Credit Card',
        description: 'No fee, quick and easy steps!',
        icons: ['Visa', 'Mastercard']
    },
    {
        header: 'Bank Transfer',
        description: 'Transfer money from your Bank account to your wallet',
        icons: ['']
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
                    <Text type={'des'} style={style.topText}>Add Money by one of the following methods:</Text>
                    {
                        config.map((card, index) => {
                            return (
                                <TouchableOpacity key={index} style={style.cardContainer} onPress={creditCard}>
                                    <Text type={'h3-b'} style={style.header}>{card.header}</Text>
                                    <Text type={'des'} style={style.description}>{card.description}</Text>
                                    <View style={style.iconContainer}>
                                        {
                                            card.icons.map((icon, index) => {
                                                if (icon === 'Alrajhi') {
                                                    return (
                                                        <Image key={index} source={require('../../assets/img/blue_logo.png')}
                                                               style={{width: 20, height: 20}} resizeMode={'contain'}/>
                                                    )
                                                } else {
                                                    return (
                                                        <Icon key={index} name={icon} width={30} height={30}
                                                              fill={AppStyles.icon_color_1} style={{marginLeft: 10}}/>
                                                    )
                                                }

                                            })
                                        }
                                    </View>
                                </TouchableOpacity>

                            )
                        })
                    }
                </ScrollView>
            </View>
        </>
    );
};
