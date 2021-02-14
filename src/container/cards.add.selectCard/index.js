// @flow
import * as React from 'react';
import {View} from 'react-native';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {PrivateRoutes} from '../../routes/RoutesList';
import {Title} from '../../components/Title';
import {Cards_MultipleCreditCardsSelection} from '../../components/Cards.MultipleCrediCardSelection';
import Text from '../../components/Text';
import {Cards_SelectCard_CardsList} from './cardsList';

type Props = {};
export const Cards_AddNewCard = (props: Props) => {
    const [selectedCardIndex, setSelectedCardIndex] = React.useState(0);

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
            <PageContainer withPadding={true} withScroll={true} style={{paddingTop: 20}}>
                <Title title={'SELECT PRODUCT TYPE'}/>
                <Cards_SelectCard_CardsList/>
            </PageContainer>

        </PageContainer>
    );
};
