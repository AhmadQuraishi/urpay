// @flow
import * as React from 'react';
import {ScrollView, View, Modal} from 'react-native';
import {WebView} from 'react-native-webview';
import API from '../../API';
import {AppHeader} from "../../components/AppHeader";
import style from "./style"
import Text from "../../components/Text";
import {useDispatch, useSelector} from "react-redux";
import {Util} from "../../util";
import {Amount} from "../../components/Amount";
import InputField from "../../components/inputFields/TextInputField";
import StandardButton from "../../components/Button";
import {MicroSite} from "./microsite";
import {SetToast} from "../../redux.actions/setToast";
import ErrorMessage from "../../API/_errorsMessages";
import SetUserDetails from "../../redux.actions/setUserDetails";


type Props = {};
export const CreditCard = (props: Props) => {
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


    const finishedAction = async (status: 'success' | 'failed' | 'timeout', amount) => {
        console.log('Caled; ', status);
        try {
            switch (status) {
                case 'success':
                    console.log('AMOUNT 22222: ', amount, amt);
                    setWebURL(null);
                    const res = await API.API_Calls.Payments.CheckPaymentStatus(UserDetails.walletNumber, txnNumber.current);
                    const walletDts = await API.API_Calls.GetWalletDts(UserDetails.mobile, null, 'full');
                    dispatch(SetUserDetails(walletDts));
                    props.navigation.navigate('CreditcardSuccess', {amount: amount});
                    break;
                case 'failed':
                    break;
                case "timeout":
                    dispatch(SetToast("Session timeout", 'warning'));
                    break;
                default:
                    console.log('Error');
            }
        } catch (e) {
            console.log(e);
            setWebURL(null);
            dispatch(SetToast(ErrorMessage(e), 'danger'));
        }
    }

    const onSubmit = React.useCallback(async () => {
        try {
            setSubmitting(true);
            const {txnNum} = await API.API_Calls.Payments.CreatePayment(amt, UserDetails.walletNumber);
            //store it to use it after the success microsite
            txnNumber.current = txnNum;
            // const status = await API.API_Calls.Payments.CheckPaymentStatus(UserDetails.walletNumber, txnNum);
            const encrypt = Util.Functions.GeneratePaymentPayload(amt, txnNum);
            const x = await API.API_Calls.AlRajhi.GetPaymentLink(encrypt);
            setWebURL(x);
            setSubmitting(false);
            console.log(x);
            // console.log(status);
        } catch (e) {
            setSubmitting(false);
            console.log(e);
        }
    }, [amt]);
    return (
        <>
            <AppHeader headerText={'Credit Card'} leftIcon={{
                icon: 'Back', action: goBack
            }}/>
            <View style={style.mainContainer}>
                <ScrollView contentContainerStyle={style.contentContainer}>
                    <View style={style.cardOne}>
                        <View style={{alignItems: 'flex-start'}}>
                            <Text style={style.smallText}>Balance</Text>
                            <Amount amount={Util.Functions.MoneyFormat(UserDetails.balance)}
                                    currencyStyle={style.currencyText}
                                    amountStyle={style.bigText} currency={'SAR'}/>
                        </View>
                        <View style={{alignItems: 'flex-end'}}>
                            <Text style={style.smallText}>Remaining Monthly Limit</Text>
                            <Amount amount={Util.Functions.MoneyFormat("400")} currencyStyle={style.currencyText}
                                    amountStyle={style.bigText} currency={'SAR'}/>
                        </View>
                    </View>
                    <View style={style.cardTwo}>
                        <InputField placeholder={'0.00'} label={'Amount'} name={'amt'} keyboardType={"numeric"}
                                    OnChange={onInputChange} disabled={submitting} editable={submitting === false}/>
                        <View>
                            <Text style={style.limitMessage}>Monthly Add Money Limit</Text>
                            <Text style={style.limitAmount}>20,000 SAR</Text>
                        </View>
                        <StandardButton label={'Next'} loading={submitting} action={onSubmit} style={style.submitButt}
                                        disabled={amt <= 0 || submitting}/>
                    </View>
                </ScrollView>
            </View>
            <MicroSite url={webURL} close={cancelPayment} amt={amt} finished={finishedAction}/>
        </>
    );
};
