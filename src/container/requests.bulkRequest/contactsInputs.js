// @flow
import * as React from 'react';
import {Animated, View} from 'react-native';
import style from './style';
import {CircleIconView} from '../../components/CircleIconView';
import {Util} from '../../util';
import Text from '../../components/Text';
import {Amount} from '../../components/Amount';
import {AppStyles} from '../../App.style';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import {Button_Icon} from '../../components/Button.Icon';

type Props = {
    includeMe: boolean,
    shakeRef?: any,
    selectedTab: number,
    selectedContacts: any,
    setSelectedContacts: any,
    changeIncludeMe: ()=>void,
    txnAmt: string,
    txnDetails: any,
    values: Object,
    isMyContribution?: boolean,
    totalAmt?: number,
    setFieldValue: (fieldName: string, value: string)=>void,
    name: string,
    mobile: string,
    img: string
}
export const Requests_BulkRequest_ContactsInput = (props: Props) => {
    const profileImgType = props.img ? 'img' : 'text';

    if (props.selectedTab === 0) {
        let evenSplitAmt = parseFloat(props.txnAmt) / (props.selectedContacts.length + ((props.includeMe === true && props.selectedContacts.length > 1) ? 1 : 0));
        if (isNaN(evenSplitAmt)) {
            evenSplitAmt = 0;
        }

        let fieldValue;
        if (props.isMyContribution === true) {
            fieldValue = props.values.amt ? parseFloat(props.values.amt.myContribution) : 0;
            if (props.isMyContribution === true && fieldValue.toFixed(2) !== evenSplitAmt.toFixed(2)) {
                props.setFieldValue(`amt.myContribution`, evenSplitAmt.toFixed(2));
            }
        } else {
            fieldValue = props.values.amt ? parseFloat(props.values.amt[props.mobile]) : 0;
            if (props.isMyContribution !== true && fieldValue.toFixed(2) !== evenSplitAmt.toFixed(2)) {
                props.setFieldValue(`amt.${props.mobile}`, evenSplitAmt.toFixed(2));
            }
        }


    }


    //remove item from selected contacts and after re-render removeFields function will remove it from the form
    const removeItem = (mobile: string) => {
        if (props.isMyContribution === true) {
            props.changeIncludeMe();
            return;
        }
        const selectedIndex = props.selectedContacts.indexOf(mobile);
        let copyItem = [...props.selectedContacts];
        copyItem.splice(selectedIndex, 1);
        Util.Functions.LayoutAnimation('easeInEaseOut');
        props.setSelectedContacts(copyItem);
    };

    return (
        <View style={style.splitBillItemContainer}>
            <View style={style.splitBillItemLeft}>
                <CircleIconView type={profileImgType} size={40} label={props.name}
                                icon={{name: props.img, color: '#fff'}}
                                bg={Util.Functions.GetNameBgColor(props.name)}/>
                <View style={{justifyContent: 'center', marginLeft: 5}}>
                    <Text size={5} weight={'regular'}>{props.name}</Text>
                    <Text size={3} weight={'light'}>{props.mobile}</Text>
                </View>
            </View>
            <View style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
                <View style={{minWidth: 90, alignItems: 'flex-end'}}>
                    {
                        props.isMyContribution === true ?
                            <>
                                <Text style={style.splitBillItemCurrency}>
                                    {Util.Constants.CURRENCY}
                                </Text>
                                <Field name={`amt.myContribution`} disabled={props.selectedTab === 0}
                                       inputFieldStyle={{height: 40, minWidth: 90}}
                                       component={InputField} keyboardType={'numeric'}
                                       placeholder={'0.00'}/>
                            </>
                            :
                            <>
                                <Text style={style.splitBillItemCurrency}>
                                    {Util.Constants.CURRENCY}
                                </Text>
                                <Field name={`amt.${props.mobile}`} disabled={props.selectedTab === 0}
                                       inputFieldStyle={{height: 40, minWidth: 90}}
                                       component={InputField} keyboardType={'numeric'}
                                       placeholder={'0.00'}/>
                            </>
                    }
                </View>

                <Button_Icon icon={'Delete'} color={AppStyles.secondary_color_3} size={15}
                             onPress={removeItem.bind(this, props.mobile)}
                             style={{marginLeft: 10}}/>

            </View>
        </View>
    );
};
