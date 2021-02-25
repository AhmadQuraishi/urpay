import * as React from 'react';
import {View, Linking, TouchableOpacity, Platform} from 'react-native';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import style from './style';
import {useTranslation} from 'react-i18next';
import {SetToast} from '../../redux/redux.actions/setToast';
import API from '../../api';
import {useDispatch} from 'react-redux';


export const Footer = (props) => {
    const {item} = props;
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const data = [{
        icon: 'CallUs',
        label: t('helpCenter.callUs'),
        IconWidth: 25,
        IconHeight: 25,
        action: () => callNumber(966502465014),
    }, {
        icon: 'SendRequest',
        label: t('helpCenter.sendreq'),
        IconWidth: 25,
        IconHeight: 25,
        action: () => console.log(';'),
    }, {
        icon: 'WhatsApp',
        label: t('helpCenter.whatsapp'),
        IconWidth: 25,
        IconHeight: 20,
        action: () => console.log(';'),
    }];

    const callNumber = phone => {
        let phoneNumber = phone;
        if (Platform.OS !== 'android') {
            phoneNumber = `telprompt:${phone}`;
        } else {
            phoneNumber = `tel:${phone}`;
        }
        Linking.canOpenURL(phoneNumber)
            .then(supported => {
                if (!supported) {
                    dispatch(SetToast(API.getErrorMessage('Phone number is not available'), 'danger'));
                    ;
                } else {
                    return Linking.openURL(phoneNumber);
                }
            })
            .catch(err => console.log(err));
    };

    return (
        <View style={style.footer}>
            {
                data.map((row) => {
                    return (
                        <View style={style.footerlinksContainer}>
                            <TouchableOpacity onPress={row.action} style={{
                                flexDirection: 'row',
                                maxWidth: '80%',
                                justifyContent: 'space-evenly',
                                alignItems: 'center',
                            }}>
                                <Icon style={{marginRight: 15}} name={row.icon} width={row.IconWidth}
                                      height={row.IconHeight} fill={'#fff'}/>
                                <Text style={{color: AppStyles.base_color_10, flex: 2}} weight={'bold'}
                                      size={5}>{row.label}</Text>
                            </TouchableOpacity>
                            <Icon name={'Next'} width={10} height={10} fill={'#fff'}/>
                        </View>
                    );
                })
            }
        </View>
    );
};
