// @flow
import * as React from 'react';
import {Image, View} from 'react-native';
import style from './style';
import Icon from '../Icons';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import Button from '../Button';

type Props = {
    iconType: 'img' | 'icon',
    leftIcon: string,//this will be based on imgType
    title: string,
    subTitle: string,
    menuOptions: Array<{ label: string | (rowIndex: number)=>string, action: (rowIndex: number)=>void }>,
    actions: Array<{ label: string | (rowIndex: number)=>string, action: (rowIndex: number)=>void, type: 'primary' | 'secondary' | 'tertiary' | 'quaternary' }>
};
export const ListView_FlatListDefault = (props: Props) => {


    return (
        <View style={style.item}>
            <View style={style.item_image}>
                {
                    props.iconType === 'img' ?
                        <Image source={{uri: props.leftIcon}} style={{width: '100%', height: '100%'}}/>
                        :
                        <Icon name={props.leftIcon} fill={'red'} width={100} height={100}/>
                }
            </View>
            <View style={style.item_name}>
                <Text size={5} numberOfLines={1} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                    {props.title}
                </Text>
                {
                    props.subTitle ?
                        <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                            {props.subTitle}
                        </Text>
                        : null
                }
                {
                    props.actions?.length > 0 &&
                    <View style={{marginTop: 5, flexDirection:'row'}}>
                        {
                            props.actions.map((action, index) => {
                                return (
                                    <Button label={action.label} style={{height: 30, maxWidth: 100}}
                                            action={action.action} type={action.type || 'primary'}/>
                                );
                            })
                        }
                    </View>
                }
                <View>

                </View>
            </View>
        </View>
    );
};
