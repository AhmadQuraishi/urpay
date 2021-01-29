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

type Props = {
    name: string,
    type: 'mobile' | 'beneficiaries',
    secondRow: string,
    img?: string,
    rightIcons: Array<{ icon: string, action: string }>,

};
export const SendMoney_Item = (props: Props) => {

    const getNameChar = () => {
        return Util.Functions.GetCharsFromString(props.name);
    };

    return (
        <View style={style.item}>
            <CircleIconView type={props.img ? 'img' : 'text'} icon={props.img ? {name: props.img} : {color:'#fff'}} size={40}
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
                {/*<ActionSheet iconWidth={15}  actions={[{label:'Send Money', action:this.onScanQrPressed}, {label:'Invite', action:this.onScanQrPressed}]}/>*/}
                {/*<Icon name={'URPay'} width={30} height={30} fill={AppStyles.primary_color_2}/>*/}
                {/*<Button label={'Invite'} action={() => {*/}
                {/*}} type={'tertiary'} style={style.actionButt}/>*/}
            </View>
        </View>
    );
};
