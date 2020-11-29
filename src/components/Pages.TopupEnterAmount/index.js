//@flow
import React, {useEffect, useRef} from 'react'
import {TextInput, View, Platform, KeyboardAvoidingView, Keyboard, TouchableWithoutFeedback} from 'react-native';
import {style} from './style'
import Text from '../Text'
import {AppHeader} from '../AppHeader'
import Button from '../Button'
import {Util} from "../../util";
import {Amount} from "../Amount";
import FormBody from "../FormBody";
import {ProgressBar} from "../ProgressBar";
import {useTranslation} from "react-i18next";
import {enter} from "react-native/Libraries/Utilities/ReactNativeTestTools";

type Props = {
    showAccountInfo?: boolean,
    balacne: string,
    max: string,
    currency: string,
    remaining: string,
    closeIcon: string,
    closeAction: ()=>void,
    action: (enteredAmt: string, formatedAmt: string) => void,
};

const Pages_TopUp = (props: Props) => {
    const {t} = useTranslation();
    const textRef = useRef(null)
    const [amount, setAmount] = React.useState('00.00');
    const [inputFieldVal, setInputFieldVal] = React.useState();
    const amountToSend = React.useRef(0);

    const changingAmount = (value) => {
        let leftValues;
        let rightValues;

        //store the actual value without formatting
        amountToSend.current = value;
        if (value.length > 4) {
            leftValues = Util.Functions.MoneyFormat(value.slice(0, -2), 0);
            rightValues = value.slice(-2);
        } else {
            const newVal = '0000' + value;
            leftValues = newVal.slice(-4, -2);
            rightValues = newVal.slice(-2);
        }
        const limitCalc = calculateLimitProgress(leftValues + '.' + rightValues);

        if (limitCalc.reachMax !== true) {
            setInputFieldVal(value);
            setAmount(leftValues + '.' + rightValues);
        }
    };

    /**
     * Calculate progress bar percentage.
     * amt: pass the user entered amount before set the state. will be used in "changingAmount" function
     */
    const calculateLimitProgress = (amt: string) => {
        let enteredAmt;
        if (amt) {
            enteredAmt = amt.replace(",", "");
        } else {
            enteredAmt = amount.replace(",", "");
        }
        enteredAmt = parseFloat(enteredAmt);
        const remaining = parseFloat(props.remaining);
        const max = props.max;
        const percentage = ((enteredAmt + remaining) / max) * 100

        return ({
            percentage: percentage > 100 ? 100 : percentage,
            reachMax: percentage > 100
        })
    }

    const onSubmit = React.useCallback(() => {
        textRef.current.blur()
        props.action(amountToSend.current, amount)
    }, [textRef, amount]);

    return (
        <View style={style.container}>
            <AppHeader headerText={'TopUp'} leftIcon={{icon: props.closeIcon, action: props.closeAction}}/>
            <TextInput
                style={style.textinput}
                value={inputFieldVal}
                autoFocus={true}
                ref={textRef}
                blurOnSubmit={false}
                keyboardType={Platform.OS == "android" ? "numeric" : "number-pad"}
                onChangeText={changingAmount}
            />

            <View style={style.moneyContainer}>
                <Text size={6} weight={'regular'} style={{textAlign: "center"}}>
                    {t('topUp.enterAmt')}
                </Text>
                <TouchableWithoutFeedback onPress={() => textRef.current.focus()}>
                    <View style={{flexDirection: "row", justifyContent: "center", marginTop: 10}}>
                        <Amount amount={amount} currency={'SAR'} amountStyle={{fontSize: Util.Functions.FontSize(15)}}/>
                    </View>
                </TouchableWithoutFeedback>
            </View>
            {
                typeof props.remaining !== 'undefined' &&
                <ProgressBar startColor={'red'} endColor={'blue'} percentage={`${calculateLimitProgress().percentage}%`}
                             style={{borderRadius: 0}}/>
            }
            <View style={style.infoContainer}>
                {
                    props.showAccountInfo &&
                    <View>
                        <View style={style.row}>
                            <Text size={4}>
                                {t('topUp.remaining')}: {Util.Functions.MoneyFormat(props.remaining)}
                            </Text>
                            <Text size={4}>
                                {t('topUp.max')}: {Util.Functions.MoneyFormat(props.max)}
                            </Text>
                        </View>
                        <View style={style.row}>

                            <Text size={4} style={{}}>
                                {t('topUp.currentBalance')}
                            </Text>

                            <Amount amount={Util.Functions.MoneyFormat(props.balacne)}
                                    amountStyle={{fontSize: Util.Functions.FontSize(4)}}
                                    currencyStyle={{fontSize: Util.Functions.FontSize(0)}} currency={'SAR'}/>
                        </View>
                    </View>
                }
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={{flex: 1}}>
                    <View>
                        <Button style={{marginTop: 20, width: "95%", alignSelf: "center"}} label={'submit'}
                                action={onSubmit}/>
                    </View>
                </KeyboardAvoidingView>
            </View>

        </View>
    );
};

Pages_TopUp.defaultProps = {
    currency: "SAR",
    showAccountInfo: true,
    closeIcon: 'Back',
}
export default Pages_TopUp;
