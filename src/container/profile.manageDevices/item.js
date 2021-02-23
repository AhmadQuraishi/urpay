// @flow
import * as React from 'react';
import {View} from 'react-native';
import {getUniqueId} from 'react-native-device-info';
import style from './style';
import {CircleIconView} from '../../components/CircleIconView';
import {Util} from '../../util';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {ActionSheet} from '../../components/ActionSheet';
import Icon from '../../components/Icons';
import Flag from 'react-native-flags';
import Button from '../../components/Button';
import {useTranslation} from 'react-i18next';

type Props = {
    id: string,
    type: 'Android' | 'IOS',
    name: string,
    dateTime: string,
    removeAction: (id: string)=>void
};
export const ManageDevices_Item = (props: Props) => {
    const {t} = useTranslation();

    console.log('-->', props.type);
    const getLogo = () => {
        if (props.type === 'IOS') {
            return 'IOS';
        } else {
            return 'Android';
        }
    };

    return (
        <View style={style.item}>
            <CircleIconView type={'icon'} icon={{name: getLogo(), color: 'black'}}
                            size={40}/>
            <View style={style.item_name}>
                <Text size={5} numberOfLines={1} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                    {props.name}
                </Text>
                <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                    {Util.Functions.DateTimeFormat(new Date(props.dateTime), true, true)}
                </Text>
            </View>
            {
                getUniqueId() !== props.id &&
                <View style={style.item_leftIconsContainer}>
                    <Button label={t('profile.remove')} action={props.removeAction} type={'tertiary'}
                            style={style.actionButt} fontStyle={style.actionButtLabel}/>
                </View>
            }
        </View>
    );
};
