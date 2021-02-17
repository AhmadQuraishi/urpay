// @flow
import * as React from 'react';
import {Image, View, TouchableOpacity} from 'react-native';
import style from './style';
import Icon from '../Icons';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import Button from '../Button';
import {ActionSheet} from '../ActionSheet';
import {Util} from '../../util';
import {CircleIconView} from '../CircleIconView';

type Props = {
    id: string | number,
    iconType: 'img' | 'icon' | 'text',
    iconSettings: { bg: string, iconColor: string },
    leftIcon: string,//this will be based on imgType
    title: string,
    subTitle: string,
    sideText?: string,
    menuOptions: Array<{ label: string | (rowIndex: number)=>string, action: (rowIndex: number)=>void }>,
    actions: Array<{ label: string | (rowIndex: number)=>string, action: (rowIndex: number)=>void, type: 'primary' | 'secondary' | 'tertiary' | 'quaternary' }>
};
export const ListView_FlatListItemWithMoreMenu = (props: Props) => {
    return (
        <View style={style.mainContainer}>
            <View style={style.item}>
                <CircleIconView type={props.iconType} icon={{name: props.leftIcon, color: props.iconSettings.iconColor}}
                                size={40}
                                label={props.title}
                                bg={props.iconSettings.bg}/>
                <TouchableOpacity style={[style.item_name]} onPress={props.onPress?.bind(this, props.id)}>
                    <Text size={5} numberOfLines={1} weight={'regular'}
                          style={{color: AppStyles.base_color_1, marginBottom: 5, paddingRight: 30}}>
                        {props.title}
                    </Text>
                    {
                        props.subTitle ?
                            <Text size={3} weight={'light'}
                                  style={{color: AppStyles.base_color_5, marginBottom: 10}}>
                                {props.subTitle}
                            </Text>
                            : null
                    }
                </TouchableOpacity>
                {
                    props.menuOptions?.length > 0 &&
                    <View>
                        <ActionSheet type={'native'} actions={props.menuOptions} id={props.id}/>
                    </View>
                }
            </View>
            <View style={style.lastRow}>
                {
                    props.actions?.length > 0 &&
                    <View style={{marginTop: 5, flexDirection: 'row', flex: 1}}>
                        {
                            props.actions.map((action, index) => {
                                return (
                                    <Button label={action.label}
                                            style={{
                                                height: 30,
                                                maxWidth: '40%',
                                                marginLeft: index !== 0 ? 5 : 0,
                                            }}
                                            action={action.action} type={action.type || 'primary'}/>
                                );
                            })
                        }
                    </View>
                }
                {
                    props.sideText ?
                        <View style={{marginLeft: 'auto'}}>
                            <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                                {props.sideText}
                            </Text>
                        </View>
                        : null
                }
            </View>
        </View>
    );
};

ListView_FlatListItemWithMoreMenu.defaultProps = {
    iconSettings: {bg: 'red', iconColor: '#fff'},
};
