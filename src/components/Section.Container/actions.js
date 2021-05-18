// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './actions.style';
import type {Section_ContainerProps} from './index';
import {CircleIconView} from '../CircleIconView';
import Text from '../Text';
import {Util} from '../../util';
import Card from '../Card';
import Icon from '../Icons';
import {AppStyles} from '../../App.style';

type Props = Section_ContainerProps & { close: ()=>void };
export const Actions = (props: Props): * => {

    return (
        <View style={{flexDirection: 'column'}}>
            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <CircleIconView type={props.icon.type} size={50}
                                    withShadow={props.icon.withShadow}
                                    label2={props.icon.label2}
                                    type2={props.icon.type2}
                                    bg2={props.icon.bg2}
                                    icon2={props.icon.icon2}
                                    label={props.icon.label}
                                    style={props.icon.style}
                                    icon={props.icon.icon}
                                    bg={props.icon.bg}/>
                    <View style={style.titleContainer}>
                        <Text weight={'bold'} numberOfLines={1} size={4} style={style.name}>{props.title}</Text>
                        <Text weight={'regular'} numberOfLines={1} size={2} style={style.status}>{props.status}</Text>
                    </View>
                </View>
                <View style={{flexDirection: 'row'}}>
                    <Text weight={'bold'} size={4} style={style.amount}>
                        {props.amount}
                    </Text>
                    <Text weight={'regular'} size={2} style={style.currency}>
                        {props.currency}
                    </Text>
                </View>
            </View>
            <View style={style.actionsListContainer}>
                {
                    props.actions?.map((action, index) => {
                        return (
                            <Card key={index} onPress={() => {
                                action.action();
                                props.close();
                            }
                            }
                                  style={[{
                                      alignItems: 'center',
                                      width: undefined,
                                      padding: 20,
                                  }, [0, props.actions.length - 1].indexOf(index) > -1 ? style.actionContainer : null]}>
                                <Icon name={action.icon} width={20} height={20} fill={AppStyles.primary_color_3}/>
                                <Text size={3} style={{marginTop: 5}}>{action.label}</Text>
                            </Card>
                        );
                    })
                }

            </View>
        </View>
    );
};
