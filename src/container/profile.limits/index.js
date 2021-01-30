// @flow
import * as React from 'react';
import {TouchableOpacity, View, ScrollView} from 'react-native';
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import style from './style';
import {ProfilePicture} from '../../components/ProfilePicture';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import {GradientContainer} from '../../components/GradientContainer';
import {useTranslation} from 'react-i18next';
import {ProgressBar} from '../../components/ProgressBar';
import PageContainer from '../../components/PageContainer';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {Util} from '../../util';

type Props = {};
export const Profile_Limits = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);

    const goBack = () => {
        props.navigation.goBack();
    };

    const getTierLevel = () => {
        const tierLevel = reduxState.UserDetails.wallets[0].tier;
        switch (tierLevel) {
            case Util.Constants.TIERS_LIST.A:
                return 20;
            case Util.Constants.TIERS_LIST.B:
                return 60;
            case Util.Constants.TIERS_LIST.C:
                return 100;
            default:
                return 20;
        }
    };
    return (
        <PageContainer withPadding={false}>
            <GradientContainer colors={AppStyles.gradiant_color_1}>
                <AppHeader headerText={t('profile.walletBenefits')} style={{backgroundColor: 'transparent'}}
                           leftIcon={{icon: 'Back', action: goBack}}/>
                <View style={style.header}>
                    <Icon name={'Badge'} width={60} height={60}/>
                    <Text size={6} style={{marginTop:20,color: AppStyles.base_color_10}}>
                        {t('profile.walletBenefitsTitle')}
                    </Text>
                </View>
            </GradientContainer>
            <ProgressBar startColor={AppStyles.gradiant_color_2[0]} endColor={AppStyles.gradiant_color_2[1]}
                         percentage={getTierLevel()} style={{borderRadius: 0}}/>
            <PageContainer withScroll={true} withPadding={true} bgColor={'transparent'}
                           style={{marginTop: 30, paddingBottom: AppStyles.tabs_height + 30}}>
                {
                    reduxState.UserDetails.tierDetails.allowedTransactionRequestTypes.map((txn, index, list) => {
                        const txnCode = txn.transactionRequestTypeCode;
                        const maxLimit = txn.maxTransactionAmountLimit;
                        return (
                            <View style={[style.row, {borderBottomWidth: index !== list.length - 1 ? 1 : 0}]}>
                                <Text size={4}
                                      style={{color: AppStyles.base_color_2}}>{t(`general.transactionRequestType.${txnCode}`)}</Text>
                                <Text size={4}
                                      style={{color: AppStyles.base_color_2}}>{`${maxLimit} ${t('general.sar')} / ${t('profile.perTxn')}`}</Text>
                            </View>
                        );
                    })
                }
            </PageContainer>
        </PageContainer>
    );
};
