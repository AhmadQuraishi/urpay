// @flow
import * as React from 'react';
import {View, KeyboardAvoidingView} from 'react-native';
import style from './style';
import {AppHeader} from "../AppHeader";
import Text from "../Text";
import {SelectInput} from "../inputFields/SelectInput";
import {Util} from "../../util";
import Button from "../Button";
import {useTranslation} from "react-i18next";


type Props = {
    pageHeader: string,
    message: string,
    includeDay: boolean,
    onClose: ()=>void,
    closeIcon: string,
    dateType: 'gregorian' | 'hijri',
    onSubmit: (date: { day: string, month: string, year: string })=>void
};
export const Pages_DateSelection = (props: Props) => {
    const {t} = useTranslation();
    const [date, setData] = React.useState({day: null, month: null, year: null});

    const dates = React.useRef({
        days: Util.Functions.GetDaysList(),
        months: Util.Functions.GetMothsList(),
        years: Util.Functions.GetYearsList(props.dateType === 'gregorian' ? 'gregorian' : 'hijri', 70)
    }).current


    const onValueChange = (type, value) => {
        if (type === 'month') {
            setData({...date, month: value});
        } else if (type === 'year') {
            setData({...date, year: value});
        } else {
            setData({...date, day: value});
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
                    <Text size={5} weight={'regular'} style={style.message}>{props.message}</Text>
                    <View style={{flexDirection: 'row', alignItems: 'center', width: '100%'}}>
                        {
                            //check if day should be selected
                            props.includeDay &&
                            <>
                                <SelectInput selectedValue={date.day} options={dates.days}
                                             inputFieldFontStyle={style.textStyle}
                                             placeholder={t('dateSelectionPage.day')} inputFieldStyle={style.inputStyle}
                                             onValueChange={onValueChange.bind(this, 'day')}/>
                                <Text style={style.textStyle}>/</Text>
                            </>
                        }
                        <SelectInput selectedValue={date.month} options={dates.months}
                                     inputFieldFontStyle={style.textStyle}
                                     placeholder={t('dateSelectionPage.month')} inputFieldStyle={style.inputStyle}
                                     onValueChange={onValueChange.bind(this, 'month')}/>
                        <Text style={style.textStyle}>/</Text>
                        <SelectInput selectedValue={date.year} options={dates.years}
                                     inputFieldFontStyle={style.textStyle}
                                     placeholder={t('dateSelectionPage.year')} inputFieldStyle={style.inputStyle}
                                     onValueChange={onValueChange.bind(this, 'year')}/>
                    </View>
                </View>
                <View style={{width: '100%', paddingBottom: 50}}>
                    <Button label={'Continue'} action={onSubmit}
                            disabled={date.month === null || date.year === null || (date.day === null && props.includeDay === true)}/>
                </View>
            </View>
        </View>
    );
};

Pages_DateSelection.defaultProps = {
    dateType: 'gregorian',
    includeDay: false
}
