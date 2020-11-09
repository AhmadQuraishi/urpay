// @flow
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import {AppHeader} from "../../components/AppHeader";
import style from "./style"
import Text from "../../components/Text";
import {useDispatch, useSelector} from "react-redux";
import {Util} from "../../util";
import {Amount} from "../../components/Amount";
import InputField from "../../components/inputFields/TextInputField";
import StandardButton from "../../components/Button";
import Button from "../../components/Button";


type Props = {};
export const Topup_EnterAmount = (props: Props) => {
    const {UserDetails} = useSelector(state => state);
    const dispatch = useDispatch();
    const [amt, setAmt] = React.useState(0);
    const [webURL, setWebURL] = React.useState(null);
    const [submitting, setSubmitting] = React.useState(false);
    const txnNumber = React.useRef();

    React.useEffect(() => {
        console.log('Updaet');
    }, []);

    const goBack = React.useCallback(() => {
        props.navigation.goBack()
    }, []);


    const cancelPayment = React.useCallback(() => {
        setWebURL(null);
    }, []);


    const onInputChange = React.useCallback((name, value) => {
        console.log(value);
        if (value) {
            setAmt(parseFloat(value));
        }
    }, []);


    const onSubmit = React.useCallback(async () => {
        try {
            props.navigation.push('TopupCardManage');
        } catch (e) {
            setSubmitting(false);
            console.log(e);
        }
    }, [amt]);
    return (
        <>
            <AppHeader headerText={'Credit Card'} leftIcon={{icon: 'Back', action: goBack}}/>
            <View style={style.mainContainer}>
                <ScrollView contentContainerStyle={style.contentContainer}>
                    <View style={style.cardOne}>
                        <View style={{alignItems: 'flex-start'}}>
                            <Text size={4} weight={"light"} style={style.smallText}>Balance</Text>
                            <Amount amount={Util.Functions.MoneyFormat(UserDetails.balance)}
                                    currencyStyle={style.currencyText} amountStyle={style.bigText}
                                    currency={'SAR'}/>
                        </View>
                        <View style={{alignItems: 'flex-end'}}>
                            <Text size={4} weight={"light"} style={style.smallText}>Remaining Monthly Limit</Text>
                            <Amount amount={Util.Functions.MoneyFormat("400")} amountStyle={style.bigText}
                                    currencyStyle={style.currencyText}
                                    currency={'SAR'}/>
                        </View>
                    </View>
                    <View style={style.cardTwo}>
                        <InputField placeholder={'0.00'} label={'Amount'} name={'amt'} keyboardType={"numeric"}
                                    onChange={onInputChange} disabled={submitting} editable={submitting === false}/>
                        <View>
                            <Text size={4} weight={"light"} style={style.limitMessage}>Monthly Add Money Limit</Text>
                            <Text size={5} weight={"regular"} style={style.limitAmount}>20,000 SAR</Text>
                        </View>
                        <Button type={'primary'} label={'Next'} loading={submitting} action={onSubmit}
                                style={style.submitButt}
                                disabled={false}/>
                    </View>
                </ScrollView>
            </View>
        </>
    );
};
