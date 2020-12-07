// @flow
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import Clipboard from '@react-native-community/clipboard';
import {useTranslation} from "react-i18next";
import {useDispatch} from "react-redux";
import style from './style';
import Icon from "../Icons";
import Text from "../Text";
import {AppStyles} from "../../App.style";
import {ClearToast, SetToast} from "../../redux/redux.actions/setToast";

type Props = {
    logo: string,
    name: string,
    iban: string,
    bankAccount: string
};
export const MyIBANDetails = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();

    React.useEffect(() => {
        return (() => {
            dispatch(ClearToast());
        })
    }, []);

    const copyItem = React.useCallback((type: string) => {
        switch (type) {
            case 'name':
                Clipboard.setString(props.name);
                break;
            case 'iban':
                Clipboard.setString(props.iban);
                break;
            case 'bank_account':
                Clipboard.setString(props.bankAccount);
                break;
        }
        dispatch(SetToast(t('general.messages.7'), 'success', false));
    }, [props.name, props.iban, props.bankAccount]);

    return (
        <View style={style.mainContainer}>
            <View style={style.logoContainer}>
                <Icon name={props.logo} width={150} height={100}/>
            </View>
            <View style={style.keyValueContainer}>
                <View style={style.keyValueLeft}>
                    <Text size={4} weight={'regular'}
                          style={{color: AppStyles.base_color_5}}>{t('topUp.receiverName')}</Text>
                    <Text size={5} weight={'bold'} style={{color: AppStyles.base_color_1}}>{props.name}</Text>
                </View>
                <TouchableOpacity onPress={copyItem.bind(this, 'name')}>
                    <Icon name={'Copy'} width={20} height={20} fill={AppStyles.primary_color_2}/>
                </TouchableOpacity>
            </View>
            <View style={style.keyValueContainer}>
                <View style={style.keyValueLeft}>
                    <Text size={4} weight={'regular'} style={{color: AppStyles.base_color_5}}>{t('topUp.iban')}</Text>
                    <Text size={5} weight={'bold'} style={{color: AppStyles.base_color_1}}>{props.iban}</Text>
                </View>
                <TouchableOpacity onPress={copyItem.bind(this, 'iban')}>
                    <Icon name={'Copy'} width={20} height={20} fill={AppStyles.primary_color_2}/>
                </TouchableOpacity>
            </View>
            <View style={[style.keyValueContainer, {borderBottomWidth: 0}]}>
                <View style={style.keyValueLeft}>
                    <Text size={4} weight={'regular'}
                          style={{color: AppStyles.base_color_5}}>{t('topUp.bankAccountNumber')}</Text>
                    <Text size={5} weight={'bold'} style={{color: AppStyles.base_color_1}}>{props.bankAccount}</Text>
                </View>
                <TouchableOpacity onPress={copyItem.bind(this, 'bank_account')}>
                    <Icon name={'Copy'} width={20} height={20} fill={AppStyles.primary_color_2}/>
                </TouchableOpacity>
            </View>
            <View style={style.shareContainer}>
                <Icon name={'Share'} width={20} height={20} fill={AppStyles.primary_color_2}/>
            </View>
        </View>
    );
};