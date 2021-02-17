// @flow
import * as React from 'react';
import {Image, View, TouchableOpacity} from 'react-native';
import style from './style';
import Icon from '../Icons';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import Button from '../Button';
import {ActionSheet} from '../ActionSheet';
import {Amount} from '../Amount';
import {Util} from '../../util';
import {CircleIconView} from '../CircleIconView';

type Props = {
    id: string | number,
    iconType: 'img' | 'icon' | 'text',
    onPress: (id: string)=>void,
    iconSettings: { bg: string, iconColor: string },
    leftIcon: string,//this will be based on imgType
    transactionType: string,//in constants
    firstRow: { leftValue: string, rightValue: { val: string, currency: string } },
    secRow: { leftValue: string, rightValue: String },
    actions: Array<{ label: string | (rowIndex: number)=>string, action: (rowIndex: number)=>void, type: 'primary' | 'secondary' | 'tertiary' | 'quaternary' }>
};
export const ListView_FlatListItemTransactional = (props: Props) => {

    const getAmountStyle = () => {
        if (props.transactionType === Util.Constants.TRANSACTION_TYPES.DEBIT) {
            return {color: AppStyles.secondary_color_3};
        } else {
            return {color: AppStyles.base_color_1};
        }
    };
    return (
        <View style={style.item}>
            <CircleIconView type={props.iconType} icon={{name: props.leftIcon, color: props.iconSettings.iconColor}}
                            size={40}
                            label={props.firstRow.leftValue}
                            bg={props.iconSettings.bg}/>
            <TouchableOpacity style={style.item_name} onPress={props.onPress?.bind(this, props.id)}>
                <View style={style.rowStyle}>
                    <Text size={5} numberOfLines={1} weight={'bold'}
                          style={{color: AppStyles.base_color_1, flex: 1, paddingRight: 30}}>
                        {props.firstRow?.leftValue}
                    </Text>
                    {
                        props.firstRow?.rightValue ?
                            <View>
                                <Amount currencyStyle={getAmountStyle()} amountStyle={getAmountStyle()}
                                        currency={props.firstRow.rightValue.currency || Util.Constants.CURRENCY}
                                        amount={`${props.transactionType === Util.Constants.TRANSACTION_TYPES.DEBIT ? '-' : ''} ${props.firstRow.rightValue.val}`}
                                        amountSize={5} currencySize={1}/>
                            </View>
                            : null
                    }

                </View>
                <View style={[style.rowStyle, {marginBottom: props.actions?.length ? 10 : 0}]}>
                    {
                        props.secRow ?
                            <Text size={3} numberOfLines={1} weight={'light'}
                                  style={{color: AppStyles.base_color_4, flex: 1}}>
                                {props.secRow?.leftValue}
                            </Text>
                            : null
                    }
                    {
                        props.secRow?.rightValue ?
                            <View style={{marginLeft: 'auto'}}>
                                <Text size={3} numberOfLines={1} weight={'light'}
                                      style={{color: AppStyles.base_color_5}}>
                                    {props.secRow?.rightValue}
                                </Text>
                            </View>
                            : null
                    }
                </View>
                <View style={{flex: 1, flexDirection: 'row', alignItems: 'flex-end'}}>
                    {
                        props.actions?.length > 0 &&
                        <View style={{flexDirection: 'row', flex: 1}}>
                            {
                                props.actions.map((action, index) => {
                                    return (
                                        <Button label={action.label}
                                                style={{height: 30, maxWidth: '40%', marginLeft: index !== 0 ? 5 : 0}}
                                                action={action.action} type={action.type || 'primary'}/>
                                    );
                                })
                            }
                        </View>
                    }

                </View>
            </TouchableOpacity>
        </View>
    );
};

ListView_FlatListItemTransactional.defaultProps = {
    iconSettings: {bg: 'red', iconColor: '#fff'},
};
