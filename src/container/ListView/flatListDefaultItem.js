// @flow
import * as React from 'react';
import {Image, View} from 'react-native';
import style from "./style";
import Icon from "../../components/Icons";
import Text from "../../components/Text";
import {AppStyles} from "../../App.style";

type Props = {
    iconType: 'img' | 'icon',
    leftIcon: string,//this will be based on imgType
    title: string,
    subTitle: string,
    menuOptions: Array<{ label: string | (rowIndex: number)=>string, action: (rowIndex: number)=>void }>,
    actions: Array<{ label: string | (rowIndex: number)=>string, action: (rowIndex: number)=>void }>
};
export const FlatListDefaultItem = (props: Props) => {


    return (
        <View style={style.item}>
            <View style={style.item_image}>
                {
                    props.iconType === 'img' ?
                        <Image source={{uri: props.leftIcon}} style={{width: '100%', height: '100%'}}/>
                        :
                        <Icon name={props.leftIcon} width={100} height={100} style={style.item_image_Icon}/>
                }
            </View>
            <View style={style.item_name}>
                <Text size={5} numberOfLines={1} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                    {props.title}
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