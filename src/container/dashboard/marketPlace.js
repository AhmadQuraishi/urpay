// @flow
import * as React from 'react';
import {View, ScrollView} from 'react-native';
import style from './_style';
import {Dashboard_Headers} from './headerText';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Card from '../../components/Card';
import {useDispatch} from 'react-redux';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';
import {useTranslation} from 'react-i18next';

type Props = {};
export const Dashboard_MarketPlace = (props: Props): any => {
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const list = [
        {
            label: 'Playstation Net',
            icon: 'Playstation',
            color: '#000',
        },
        {
            label: 'Prepaid Cards',
            icon: 'Cards_Filled',
            color: AppStyles.primary_color_2,
        },
        {
            label: 'STC Saw Recharge',
            icon: 'STC',
            color: '#000',
        },
        {
            label: 'Apple iTunes',
            icon: 'ApplePay',
            color: '#000',
        },
    ];
    const seeAllAction = React.useCallback(() => {
        dispatch(SetComingSoon(true));
    }, []);

    return (
        <Card style={style.marketPlaceContainer}>
            <Dashboard_Headers title={t('dashboard.marketPlace')} seeAllAction={seeAllAction}/>
            <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}
                        contentContainerStyle={{marginTop: 20}}>
                {
                    list.map((item, index) => {
                        return (
                            <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                <View style={style.marketPlaceItem}>
                                    <Icon name={item.icon} fill={item.color} width={30} height={30}/>
                                    <Text size={3} weight={'regular'} style={{textAlign: 'center'}}>
                                        {item.label}
                                    </Text>
                                </View>
                                <View style={style.marketPlaceItemBorder}/>
                            </View>
                        );
                    })
                }
            </ScrollView>
        </Card>
    );
};
