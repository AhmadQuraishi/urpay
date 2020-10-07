// @flow
import * as React from 'react';
import {View, ScrollView, TouchableOpacity} from 'react-native';
import style from './style';
import {AppHeader} from "../../components/AppHeader";
import Icon from "../../components/Icons";
import Text from "../../components/Text";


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
        icons: ['Back']
    },
    {
        header: 'Bank Transfer',
        description: 'Transfer money from your Bank account to your wallet',
        icons: ['Back']
    }
]
export const TopupList: * = (props: Props): * => {
    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const creditCard = React.useCallback(() => {
        props.navigation.push('Creditcard');
    }, []);
    return (
        <>
            <AppHeader headerText={'Add Money'} leftIcon={{icon: 'Back', action: goBack}}/>
            <View style={style.mainContainer}>
                <ScrollView contentContainerStyle={{padding: 15}}>
                    <Text style={style.topText}>Add Money by one of the following methods:</Text>
                    {
                        config.map((card, index) => {
                            return (
                                <TouchableOpacity key={index} style={style.cardContainer} onPress={creditCard}>
                                    <Text style={style.header}>{card.header}</Text>
                                    <Text style={style.description}>{card.description}</Text>
                                    <View style={style.iconContainer}>
                                        {
                                            card.icons.map((icon, index) => {
                                                return (
                                                    <Icon key={index} name={icon} width={30} height={30}
                                                          fill={'black'}/>
                                                )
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
