// @flow
import * as React from 'react';
import {View} from 'react-native';
import {Cards_MultipleCreditCardsSelection} from '../../components/Cards.MultipleCrediCardSelection';
import Text from '../../components/Text';

type Props = {
    title: string,
    subTitle: string,

};
export const Cards_SelectCard_CardsList = (props: Props) => {
    return (
        <View>
            <View style={{flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: 30}}>
                <Text size={6} weight={'bold'}>Platinum</Text>
                <Text size={2}>Multi Currency Card</Text>
            </View>
            <Cards_MultipleCreditCardsSelection style={{marginVertical: 10}} cardsList={[
                {cardNumber: '1111111111111', name: 'khaled jabari'},
                {cardNumber: '2222222222222', name: 'khaled jabari'},
                {cardNumber: '3333333333333', name: 'khaled jabari'},
                {cardNumber: '4444444444444', name: 'khaled jabari'},
                {cardNumber: '5555555555555', name: 'khaled jabari'},
                {cardNumber: '6666666666666', name: 'khaled jabari'},
            ]}/>
        </View>
    );
};
