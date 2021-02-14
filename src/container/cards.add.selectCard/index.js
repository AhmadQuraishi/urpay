// @flow
import * as React from 'react';
import {View} from 'react-native';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {PrivateRoutes} from '../../routes/RoutesList';
import {Title} from '../../components/Title';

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
            <AppHeader headerText={'Product Type'} leftIcon={{icon: 'Back', action:goBack}}/>
            <PageContainer withPadding={true} withScroll={true}>
                <Title title={'SELECT PRODUCT TYPE'}/>
                
            </PageContainer>

        </PageContainer>
    );
};
