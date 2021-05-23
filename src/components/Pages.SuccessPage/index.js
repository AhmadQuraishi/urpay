// @flow
import * as React from 'react';
import {View, ScrollView, TouchableOpacity} from 'react-native';
import style from './style';
import {AppStyles} from '../../App.style';
import Text from '../Text';
import Icon from '../Icons';
import Button from '../Button';
import {GradientContainer} from '../GradientContainer';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';
import {AppHeader} from '../AppHeader';
import {TabsActions} from '../TabsActions';


type Props = {
    amt?: ?string,
    id?: ?string,
    closeAction: ()=>void,
    type: 'topUp' | 'transfer' | 'beneficiary' | 'requestMoney' | 'issueNewCard' | 'changePin' | 'internationalBenef',
    name: string,
    message: string,
    tabsActions?: { label: string, action: ()=>void, icon: string, }[],
    actionButton?: { label: string, action: ()=>void }[],
};
export const Pages_SuccessPage = (props: Props): any => {
    const {t} = useTranslation();

    const icon = () => {
        switch (props.type) {
            case 'topUp':
                return (<Icon name={'Animation_Payment_Success'}/>);
            case 'transfer':
            case 'beneficiary':
                return (<Icon name={'Animation_TransactionSuccess'}/>);
            default:
                return (<Icon name={'Animation_TransactionSuccess'}/>);
        }
    };

    const message = () => {
        switch (props.type) {
            case 'topUp':
                return (`${props.message}\n ${props.amt} ${Util.Constants.CURRENCY} ${t('successPage.wasSuccessful')}`);
            case 'transfer':
                return (`${props.message}\n ${props.amt} ${Util.Constants.CURRENCY} ${t('successPage.wasSuccessful')}`);
            case 'beneficiary':
                return (`${props.message}\n ${props.name} ${t('successPage.wasSuccessful2')}`);
            case 'internationalBenef':
                return (`${props.message}\n ${props.id} \n ${t('successPage.wasSuccessful')}`);
            case 'requestMoney':
                return (`${props.message}\n ${props.id} ${t('successPage.wasSuccessful2')}`);
            case 'changePin':
                return (`${props.message}`);
            case 'betweenCards':
                return (`${props.message}`);
            case 'issueNewCard':
                return (`${props.message}`);
            default:
                return (`${props.message}\n ${props.amt} ${Util.Constants.CURRENCY} ${t('successPage.wasSuccessful')}`);
        }
    };

    return (
        <GradientContainer colors={AppStyles.gradiant_color_1} style={style.mainContainer}>
            <ScrollView contentContainerStyle={{justifyContent: 'center', alignItems: 'center'}}>
                {
                    typeof props.closeAction === 'function' &&
                    <AppHeader leftIcon={{icon: 'Cancel', action: props.closeAction}}
                               style={{backgroundColor: 'transparent'}}/>
                }
                <View style={style.animationIcon}>
                    {
                        icon()
                    }

                </View>
                <Text size={9} weight={'bold'} style={style.bigText}>
                    {
                        message()
                    }
                </Text>
                <View style={style.lineSeparator}/>
                <Text size={6} weight={'regular'} style={[style.bigText, {marginBottom: 10}]}>
                    {Util.Functions.DateTimeFormat(new Date(), true)}

                </Text>
                {
                    props.tabsActions && props.tabsActions.length > 1 ?
                        <TabsActions actions={props.tabsActions}/>
                        : null
                }
                {
                    props.actionButton && props.actionButton.map((butt, index) => {
                        return (
                            <Button label={butt.label} type={'primary'} loading={false}
                                    action={butt.action}
                                    style={[style.backButt, {marginTop: index === 0 ? 100 : 0}]}
                                    fontStyle={{color: AppStyles.primary_color_2}}/>
                        );
                    })
                }
            </ScrollView>
        </GradientContainer>
    );
};
