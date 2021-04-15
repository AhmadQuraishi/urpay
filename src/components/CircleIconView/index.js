// @flow
import * as React from 'react';
import {Image, View} from 'react-native';
import style from './style';
import Icon from '../Icons';
import Text from '../Text';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';

type Props = {
    type: 'icon' | 'text' | 'img',
    size: number,
    bg?: string,
    icon?: { name: string, color: string },
    label?: string,
    withShadow: boolean,
    style?: any,
    type2?: 'icon' | 'text' | 'img',
    icon2?: { name: string, color: string },
    label2?: string,
    bg2?: string,


    //   bg2={"purple"}
};
export const CircleIconView = (props: Props): any => {

    const getIconSize = () => {
        if (props.type === 'icon') {
            return props.size * 0.8;
        } else {
            return props.size * 2;
        }
    };
    const getIconSize2 = () => {
        if (props.type === 'icon') {
            return props.size * 0.8/10;
        } else {
            return props.size * 2/10;
        }
    };

    return (
        <View
            style={[style.mainContainer, {
                width: props.size,
                height: props.size,
                shadowColor: props.bg ? props.bg === '#fff' || props.bg === '#ffffff' ? '#000' : props.bg : '#000',
                shadowOpacity: props.withShadow === true ? 0.2 : 0,
            }, props.style]}>
            <View style={[style.insideContainer, {
                width: props.size,
                height: props.size,
                borderRadius: props.size / 2,
                backgroundColor: props.bg,

            }]}>
                {
                    props.type === 'img' ?
                        <Image source={{uri: props.icon?.name}} style={{width: '100%', height: '100%'}}/>
                        :
                        <>
                            {
                                props.icon?.name ?
                                    <Icon name={props.icon.name} fill={props.icon.color} width={getIconSize()}
                                          height={getIconSize()}
                                          style={{position: props.type === 'text' ? 'absolute' : 'relative'}}/>
                                    : null
                            }
                            {
                                props.type === 'text' &&
                                <Text size={props.size * 0.2} weight={'bold'} style={{color: props.icon?.color}}>
                                    {Util.Functions.GetCharsFromString(props.label || '---')}
                                </Text>
                            }
                        </>

                }
            </View>
            <View style={[style.insideContainer, {
                width: props.size/3,
                height: props.size/3,
                borderRadius: props.size / 6,
                backgroundColor: props.bg2,
                position:"absolute",
                bottom:0,
                right:0

            }]}>
                {
                    props.type === 'img' ?
                        <Image source={{uri: props.icon2?.name}} style={{width: '100%', height: '100%'}}/>
                        :
                        <>
                            {
                                props.icon2?.name?
                                    <Icon name={props.icon2.name} fill={props.icon2.color} width={getIconSize2()}
                                          height={getIconSize2()}
                                          style={{position: props.type2 === 'text' ? 'absolute' : 'relative'}}/>
                                    : null
                            }
                            {
                                props.type2 === 'text' &&
                                <Text size={props.size * 0.2*0.03} weight={'bold'} style={{color: props.icon2?.color}}>
                                    {Util.Functions.GetCharsFromString(props.label2 || '---')}
                                </Text>
                            }
                        </>

                }
            </View>
        </View>
    );
};
