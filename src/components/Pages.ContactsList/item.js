// @flow
import * as React from 'react';
import {View, Image} from 'react-native';
import style from './style';
import Text from "../Text";
import {AppStyles} from "../../App.style";
import Icon from "../Icons";
import Button from "../Button";
import {ActionSheet} from "../ActionSheet";

type Props = {
    name: string,
    type: string,
    img?: string,
    rightIcons: Array<{ icon: string, action: string }>,

};
export const SendMoney_Item = (props: Props) => {

    const getNameChar = () => {
        const name = props.name.split(" ");
        if (name.length > 1) {
            return `${name[0][0].toUpperCase()}${name[name.length - 1][0].toUpperCase()}`;
        } else {
            return `${name[0][0].toUpperCase()}`;
        }
    }

    return (
        <View style={style.item}>
            <View style={style.item_nameCircle}>
                {
                    props.img ? <Image source={{uri: props.img}} style={{width: '100%', height: '100%'}}/>
                        :
                        <>
                            <Icon name={'Pattern'} width={100} height={100} style={style.item_nameCircle_pattern}/>
                            <Text size={8} weight={'bold'}
                                  style={{color: AppStyles.base_color_10}}>{getNameChar()}</Text>
                        </>
                }
            </View>
            <View style={style.item_name}>
                <Text size={5} numberOfLines={1} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                    {props.name}
                </Text>
                {
                    props.type ?
                        <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                            {props.type}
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