// @flow
import * as React from 'react';
import {View} from 'react-native';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {Title} from '../../components/Title';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';

type Props = {};
export const SplitBill = (props: Props) => {
    const {t} = useTranslation();

    const goBack = () => {
        props.navigation.goBack();
    };
    return (
        <PageContainer withPadding={false}>
            <AppHeader leftIcon={{icon: 'Back', action: goBack}} headerText={t('splitBill.splitBill')}/>
            <PageContainer withScroll={true} style={{marginTop:20}}>
                <Title title={t('splitBill.billDetails')}/>
                <ListView_FlatListItemTransactional iconType={'text'} id={'q'} transactionType={''}/>
            </PageContainer>

        </PageContainer>
    );
};
