// @flow
import * as React from 'react';
import {View, Image} from 'react-native';
import style from './style';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import Icon from '../Icons';
import Button from '../Button';
import {ActionSheet} from '../ActionSheet';
import {Util} from '../../util';
import {CircleIconView} from '../CircleIconView';
import Flag from 'react-native-flags';
import Env from '../../../env';

type Props = {
    name: string,
    type: 'mobile' | 'beneficiaries',
    secondRow: string,
    img?: string,
    isUrPay: boolean,

};
export const SendMoney_Item = (props: Props) => {

    const getNameChar = () => {
        return Util.Functions.GetCharsFromString(props.name);
    };

    const invite = () => {
        Util.Functions.Share(Env.iosStoreURL);
    };

    return (
        <View style={style.item}>
            <CircleIconView type={props.img ? 'img' : 'text'} icon={props.img ? {name: props.img} : {color: '#fff'}}
                            size={40}
                            bg={Util.Functions.GetNameBgColor(props.name)}
                            label={props.name}/>
            <View style={style.item_name}>
                <Text size={5} numberOfLines={1} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                    {props.name}
                </Text>
                {
                    props.secondRow ?
                        <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                            {props.secondRow}
                        </Text>
                        : null
                }
            </View>
            <View style={style.item_leftIconsContainer}>
                <ActionSheet type={'native'} iconWidth={15} actions={[{
                    label: 'Send Money', action: invite,
                }, {
                    label: 'Invite', action: invite,
                },
                ]}/>
                {
                    props.isUrPay === true &&
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Icon name={'URPay'} width={30} height={30} fill={AppStyles.primary_color_2}/>
                        <Flag size={24} code={'SA'} type={'flat'} style={{marginLeft: 5}}/>
                    </View>
                }
                {
                    props.isUrPay === false && props.type === 'mobile' &&
                    <Button label={'Invite'} action={invite} type={'tertiary'} style={style.actionButt}/>
                }
            </View>
        </View>
    );
};
