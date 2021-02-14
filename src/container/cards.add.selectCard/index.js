// @flow
import * as React from 'react';
import {View} from 'react-native';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {PrivateRoutes} from '../../routes/RoutesList';
import {Title} from '../../components/Title';
import {Cards_MultipleCreditCardsSelection} from '../../components/Cards.MultipleCrediCardSelection';

type Props = {};
export const Cards_AddNewCard = (props: Props) => {

    const goBack = () => {
        if (props.navigation.canGoBack()) {
            props.navigation.goBack();
        } else {
            props.navigation.reset({index: 0, routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}]});
        }
    };
    return (
        <PageContainer withPadding={false}>
            <AppHeader headerText={'Product Type'} leftIcon={{icon: 'Back', action: goBack}}/>
            <PageContainer withPadding={true} withScroll={true} style={{paddingTop:20}}>
                <Title title={'SELECT PRODUCT TYPE'}/>
                <Cards_MultipleCreditCardsSelection style={{marginVertical:10}} cardsList={[
                    {cardNumber: '1111111111111', name: 'khaled jabari'},
                    {cardNumber: '2222222222222', name: 'khaled jabari'},
                    {cardNumber: '3333333333333', name: 'khaled jabari'},
                    {cardNumber: '4444444444444', name: 'khaled jabari'},
                    {cardNumber: '5555555555555', name: 'khaled jabari'},
                    {cardNumber: '6666666666666', name: 'khaled jabari'},
                ]}/>
            </PageContainer>

        </PageContainer>
    );
};
