// @flow
import * as React from 'react';
import {View} from 'react-native';
import {Field} from 'formik';
import {style} from './style';
import Text from '../Text';
import {CircleIconView} from '../CircleIconView';
import InputField from '../inputFields/TextInputField';
import {Util} from '../../util';

type Props = {};
export const EnterAmount_SplitBillGroup = (props: Props) => {
    const amountsList = React.useRef();

    const renderItem = (item: { name: string, mobile: string, img: string }) => {
        return (
            <View style={style.splitBillItemContainer}>
                <View style={style.splitBillItemLeft}>
                    <CircleIconView type={'text'} size={40} label={item.name} icon={{color: '#fff'}}
                                    bg={Util.Functions.GetNameBgColor(item.name)}/>
                    <View style={{justifyContent: 'center', marginLeft: 5}}>
                        <Text size={5} weight={'regular'}>{item.name}</Text>
                        <Text size={3} weight={'light'}>{item.mobile}</Text>
                    </View>
                </View>
                <View style={{width: 100}}>
                    <Text style={style.splitBillItemCurrency}>{Util.Constants.CURRENCY}</Text>
                    <Field name={`amt.${item.mobile}`} inputFieldStyle={{height: 40}}
                           component={InputField} keyboardType={'numeric'}
                           placeholder={'0.00'}/>
                </View>
            </View>
        );
    };

    return (
        <View style={{marginTop: 20}}>
            <View>
                <Text weight={'bold'} size={4}>Your Group</Text>
            </View>
            {
                renderItem({name: 'Khaled Jabari', mobile: '+966508017835'})
            }
            {
                renderItem({name: 'Khaled Jabari', mobile: '+966508017838'})
            }
            {
                renderItem({name: 'Khaled Jabari', mobile: '+966508017833'})
            }
        </View>
    );
};
