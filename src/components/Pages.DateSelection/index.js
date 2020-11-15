// @flow
import * as React from 'react';
import {View, KeyboardAvoidingView} from 'react-native';
import style from './style';
import {AppHeader} from "../AppHeader";
import Text from "../Text";
import {SelectInput} from "../inputFields/SelectInput";
import {Util} from "../../util";
import Button from "../Button";


type Props = {
    pageHeader: string,
    onClose: ()=>void,
    closeIcon: string,
    onSubmit: (date: string)=>void
};
export const Pages_DateSelection = (props: Props) => {
    const [date, setData] = React.useState({month: null, year: null});

    const dates = React.useRef({
        months: Util.Functions.GetMothsList(),
        years: Util.Functions.GetYearsList('hijri', 70)
    }).current


    const onValueChange = (type, value) => {
        if (type === 'month') {
            setData({...date, month: value});
        } else {
            setData({...date, year: value});
        }
    }

    const onSubmit = () => {
        props.onSubmit(date);
    }

    return (
        <View style={{flex: 1}}>
            <AppHeader headerText={props.pageHeader}
                       leftIcon={{icon: props.closeIcon ? props.closeIcon : 'Back', action: props.onClose}}/>
            <View style={style.mainContainer}>
                <View style={{flex: 1, alignItems: 'center'}}>
                    <Text size={5} weight={'regular'} style={style.message}>Please enter your date of birth</Text>
                    <View style={{flexDirection: 'row', alignItems: 'center', width: '100%'}}>
                        <SelectInput selectedValue={date.month} options={dates.months}
                                     inputFieldFontStyle={style.textStyle}
                                     placeholder={'MM'} inputFieldStyle={style.inputStyle}
                                     onValueChange={onValueChange.bind(this, 'month')}/>
                        <Text style={style.textStyle}>/</Text>
                        <SelectInput selectedValue={date.year} options={dates.years}
                                     inputFieldFontStyle={style.textStyle}
                                     placeholder={'YYYY'} inputFieldStyle={style.inputStyle}
                                     onValueChange={onValueChange.bind(this, 'year')}/>
                    </View>
                </View>
                <View style={{width: '100%', paddingBottom: 50}}>
                    <Button label={'Continue'} action={onSubmit} disabled={date.month === null || date.year === null}/>
                </View>
            </View>
        </View>
    );
};
