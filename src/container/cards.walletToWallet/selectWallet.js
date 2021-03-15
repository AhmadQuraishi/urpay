// @flow
import * as React from 'react';
import {View} from 'react-native';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';

type Props = {
    close(): void,
};
export const Cards_WalletToWallet_Select = (props: Props) => {
    return (
        <PageContainer withPadding={false} withScroll={false}>
            <AppHeader leftIcon={{icon: 'Cancel', action: props.close}} headerText={'Select from account'}/>
        </PageContainer>
    );
};
