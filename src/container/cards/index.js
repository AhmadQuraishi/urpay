// @flow
import * as React from 'react';
import {Text, StyleSheet, View, ScrollView} from "react-native";
import {useTranslation} from "react-i18next";
import {AppHeader} from "../../components/AppHeader";
import {Cards_CreditCard} from "../../components/Cards.CreditCard"
import {AddCardButton} from "../../components/AddCardButton";
import style from "./style";
import {SharedElement} from 'react-native-motion';
import {TranslateYAndOpacity} from 'react-native-motion';

type Props = {};

export const Cards = (props: Props) => {
    const {t} = useTranslation();

    const goBack = () => {
        props.navigation.goBack();
    }

    return (


        <View style={style.mainContainer}>
            <AppHeader headerText={t('general.urPaycards')} leftIcon={{icon: 'Back', action: goBack}}
                       rightIcon={[{icon: t('general.Benefits'), action: goBack, type: 'text'}]}
            />

                <View style={style.cardContainer}>
                    <Cards_CreditCard type={'VISA'} cardNum={"5100 9252 1243 8804"} userName={"Modhi Muhammad"}/>
                    <View >
                        <Cards_CreditCard type={'MASTER'} cardNum={"4801 7698 7197 1639"} userName={"Modhi Muhammad"}/>
                    </View>
                    <Cards_CreditCard type={'MASTER'} cardNum={"4801 7698 7197 1639"} userName={"Modhi Muhammad"}/>
                    <View style={style.addButton}><AddCardButton title={"Add New Card"} onPress={goBack}/></View>

                </View>

        </View>


    );
};
