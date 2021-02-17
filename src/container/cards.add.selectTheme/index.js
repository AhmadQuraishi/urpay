// @flow
import * as React from 'react';
import {View} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import PageContainer from '../../components/PageContainer';
import {Title} from '../../components/Title';
import {Cards_SelectCard_CardsList} from './cardsList';
import Button from '../../components/Button';
import {PrivateRoutes} from '../../routes/RoutesList';
import {CardsList_CardsType} from './cardType';

type Props = {
    route: {
        params: {
            cardIndex: number
        }
    }
};
export const Cards_Add_SelectTheme = (props: Props) => {
    const [selectedCardIndex, setSelectedCardIndex] = React.useState(0);

    const goBack = () => {
        if (props.navigation.canGoBack()) {
            props.navigation.goBack();
        } else {
            props.navigation.reset({index: 0, routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}]});
        }
    };

    const setSelectedCard = (index: number) => {
        setSelectedCardIndex(index);
    };

    const submit = () => {
        props.navigation.push(PrivateRoutes.CARDS.ADD_NEW_ADDRESS);
    };

    return (
        <PageContainer withPadding={false}>
            <AppHeader headerText={'Product Type'} leftIcon={{icon: 'Back', action: goBack}}/>
            <PageContainer withPadding={true} withScroll={true} style={{paddingTop: 20, paddingBottom: 20, flex: 1}}>
                <View style={{flex: 1}}>
                    <Title title={'SELECT THEME'}/>
                    <Cards_SelectCard_CardsList setSelectedCardIndex={setSelectedCard}
                                                selectedCardIndex={props.route.params.cardIndex}/>
                    <CardsList_CardsType/>
                    {/*<Cards_SelectCard_Features selectedCardIndex={selectedCardIndex}/>*/}
                </View>
                <Button label={'Select'} action={submit} type={'primary'} style={{marginTop: 20}}/>
            </PageContainer>
        </PageContainer>
    );
};
