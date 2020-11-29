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

type Props = {
    showAccountInfo?: boolean,
    balacne: string,
    max: string,
    currency: string,
    remaning: string,
    closeIcon: string,
    closeAction: ()=>void,
    action: (enteredAmt: string, formatedAmt: string) => void,
};

const Pages_TopUp = (props: Props) => {
    const {t} = useTranslation();
    const textRef = useRef(null)
    const [amount, setAmount] = React.useState('00.00');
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
        setAmount(leftValues + '.' + rightValues);
    };

    const onSubmit = React.useCallback(() => {
        textRef.current.blur()
        props.action(amountToSend.current, amount)
    }, [textRef, amount]);

    return (
        <View style={style.container}>
            <AppHeader headerText={'TopUp'} leftIcon={{icon: props.closeIcon, action: props.closeAction}}/>
            <TextInput
                style={style.textinput}
                autoFocus={true}
                ref={textRef}
                blurOnSubmit={false}
                keyboardType={Platform.OS == "android" ? "numeric" : "number-pad"}
                onChangeText={changingAmount}
            />

            <View style={style.moneyContainer}>
                <Text size={6} weight={'regular'} style={{textAlign: "center"}}>
                    Enter Amount
                </Text>
                <TouchableWithoutFeedback onPress={() => textRef.current.focus()}>
                    <View style={{flexDirection: "row", justifyContent: "center", marginTop: 10}}>
                        <Amount amount={amount} currency={'SAR'} amountStyle={{fontSize: Util.Functions.FontSize(15)}}/>
                    </View>
                </TouchableWithoutFeedback>
            </View>
            <ProgressBar startColor={'red'} endColor={'blue'} percentage={'50%'} style={{borderRadius: 0}}/>
            <View style={style.infoContainer}>
                {
                    props.showAccountInfo &&
                    <View>
                        <View style={style.row}>
                            <Text size={4}>
                                {t('topUp.remaining')}: {props.balacne}
                            </Text>
                            <Text size={4}>
                                {t('topUp.max')}: {props.max}
                            </Text>
                        </View>
                        <View style={style.row}>

                            <Text size={4} style={{}}>
                                {t('topUp.currentBalance')}
                            </Text>

                            <Amount amount={30} amountStyle={{fontSize: Util.Functions.FontSize(4)}}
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
