// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import Clipboard from '@react-native-community/clipboard';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import style from './style';
import Icon from '../Icons';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import {ClearToast, SetToast} from '../../redux/redux.actions/setToast';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {Button_Icon} from '../Button.Icon';

type Props = {
    onClose: ()=>void
}
export const MyIBANDetails = (props: Props): * => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const {i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const language: string = i18n.language;

    React.useEffect(() => {
        return (() => {
            dispatch(ClearToast());
        });
    }, []);

    const copyItem = (type: string) => {
        switch (type) {
            case 'name':
                Clipboard.setString(getName());
                break;
            case 'iban':
                Clipboard.setString(reduxState.UserDetails.virtualIBAN || '---');
                break;
            case 'bank_account':
                Clipboard.setString(reduxState.UserDetails.virtualIBAN || '---');
                break;
        }
        dispatch(SetToast(t('general.messages.7'), 'success',false));
    };

    const getName = () => {
        const name = reduxState.UserDetails.consumerName[language];
        if (name) {
            return name;
        } else {
            return reduxState.UserDetails.consumerName.en;
        }
    };

    return (
        <View style={style.mainContainer}>
            <View style={style.logoContainer}>
                <Icon name={'AlrjahiLOGO'} width={200} height={150}/>
            </View>
            <Button_Icon icon={'Cancel'} style={style.closeIcon} color={AppStyles.primary_color_3} size={20}
                         onPress={props.onClose}/>
            <View style={style.keyValueContainer}>
                <View style={style.keyValueLeft}>
                    <Text size={2} weight={'regular'} style={{color: AppStyles.base_color_5}}>
                        {t('topUp.receiverName')}
                    </Text>
                    <Text size={4} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                        {getName()}
                    </Text>
                </View>
                <TouchableOpacity onPress={copyItem.bind(this, 'name')}>
                    <Icon name={'Copy'} width={20} height={20} fill={AppStyles.primary_color_3}/>
                </TouchableOpacity>
            </View>
            <View style={style.keyValueContainer}>
                <View style={style.keyValueLeft}>
                    <Text size={2} weight={'regular'} style={{color: AppStyles.base_color_5}}>
                        {t('topUp.iban')}
                    </Text>
                    <Text size={4} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                        {reduxState.UserDetails.virtualIBAN || '---'}
                    </Text>
                </View>
                <TouchableOpacity onPress={copyItem.bind(this, 'iban')}>
                    <Icon name={'Copy'} width={20} height={20} fill={AppStyles.primary_color_3}/>
                </TouchableOpacity>
            </View>
            <View style={[style.keyValueContainer, {borderBottomWidth: 0}]}>
                <View style={style.keyValueLeft}>
                    <Text size={2} weight={'regular'} style={{color: AppStyles.base_color_5}}>
                        {t('topUp.bankAccountNumber')}
                    </Text>
                    <Text size={4} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                        {props.bankAccount}
                    </Text>
                </View>
                <TouchableOpacity onPress={copyItem.bind(this, 'bank_account')}>
                    <Icon name={'Copy'} width={20} height={20} fill={AppStyles.primary_color_3}/>
                </TouchableOpacity>
            </View>
        </View>
    );
};
