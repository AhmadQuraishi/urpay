//@flow
import React, {useEffect, useRef} from 'react';
import {
    TextInput,
    View,
    Platform,
    Animated,
    KeyboardAvoidingView,
    Keyboard,
    TouchableWithoutFeedback,
    ScrollView,
} from 'react-native';
import _ from 'lodash';
import {style} from './style';
import API from '../../api';
import Text from '../Text';
import {AppHeader} from '../AppHeader';
import Button from '../Button';
import {Util} from '../../util';
import {Amount} from '../Amount';
import {ProgressBar} from '../ProgressBar';
import {useTranslation} from 'react-i18next';
import Switcher from '../inputFields/Switcher';
import {AppStyles} from '../../App.style';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {LOGIN_STATUS} from '../../redux/redux.actions/setLoginStatus';
import InputField from '../inputFields/TextInputField';
import {Form} from '../Form';
import FormBody from '../FormBody';
import {SelectInput} from '../inputFields/SelectInput';
import type {TransferProcessType} from '../TransferProcess';
import {Field} from 'formik';
import {EnterAmount_LimitInfo} from './limitInfo';

export type EnterAmountExtraFieldsType = { includeFees?: boolean, purposeOfTransfer?: string, description?: stting }
export type EnterAmountActionType = (enteredAmt: string, formatedAmt: string, extraFields: EnterAmountExtraFieldsType) => void
export type InfoLimitsType = { groupInMaxLimit: number, groupOutMaxLimit: number }
type Props = {
    headerTitle: string,
    showAccountInfo?: boolean,
    txnType: string,//check constants
    currency: string,
    remaining: string,
    closeIcon: string,
    closeAction: ()=>void,
    decimalFormatted: boolean,
    showIncludeFeesToggle: boolean,
    /*this will be used in case we need to show a message.
    ex:when we try to send a money for non URPay mobile
    * */
    message: string,
    action: (enteredAmt: string, formatedAmt: string, extraFields: { includeFees?: boolean, purposeOfTransfer?: string, note?: string, description?: stting, }) => void,
    disableButton: boolean,
};

const Pages_EnterAmt = (props: Props) => {
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const textRef = useRef(null);
    const [amount, setAmount] = React.useState('0.00');
    const [inputFieldVal, setInputFieldVal] = React.useState();
    const [includeFeesFlag, setIncludeFeesFlag] = React.useState(null);
    const [loading, setLoader] = React.useState(false);
    const [consumedLimit, setConsumedLimit] = React.useState(0);
    const [txnMaxLimit, setTxnMaxLimit] = React.useState(0);
    const [showInfoLimit, setShowInfoLimit] = React.useState(false);
    //this will have the information about the transaction limit, will be used inside info modal
    const infoLimitsDetails = React.useRef<InfoLimitsType>({});
    const amountToSend = React.useRef(0);
    const shakeAnimation = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        getConsumedLimit();
        getTxnLimitMax();
    }, []);

    /**
     * Get consumed limit based on transaction
     * @returns {Promise<void>}
     */
    const getConsumedLimit = async () => {
        try {
            setLoader(true);
            const tierLimits = reduxState.UserDetails.tierDetails.allowedTransactionRequestTypes;
            const txnLimitDetails = _.find(tierLimits, {transactionRequestTypeCode: props.txnType});
            if (txnLimitDetails !== undefined) {
                const response = await API.API_Calls.ConsumerMng.getWalletConsumedLimit({
                    walletId: reduxState.UserDetails.wallets[0].id,
                    transactionId: txnLimitDetails.transactionRequestTypeId,
                });

                if (response.withError === false) {
                    if (props.txnType === Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA) {
                        setConsumedLimit(response.body.length ? response.body[0].incomingMonthlyConsumption : 0);
                    } else {
                        setConsumedLimit(response.body.length ? response.body[0].outgoingMonthlyConsumption : 0);
                    }
                    const groupDetails = _.find(reduxState.UserDetails.tierDetails.allowedTransactionGroups, {transactionGroupId: response.body[0].transactionGroupId});

                    if (groupDetails !== undefined) {
                        infoLimitsDetails.current = {
                            groupInMaxLimit: groupDetails.incomingMonthlyLimit,
                            groupOutMaxLimit: groupDetails.outgoingMonthlyLimit,
                        };
                    }
                } else {
                    setConsumedLimit(0);
                }
            }
            setLoader(false);
        } catch (e) {
            Util.Functions.Logging(e, 'info');
            setLoader(false);
        }
    };

    /**
     * get transaction max limit based on transaction type
     * @returns {number|*|number}
     */
    const getTxnLimitMax = () => {
        const tierLimits = reduxState.UserDetails.tierDetails.allowedTransactionRequestTypes;
        const txnLimitDetails = _.find(tierLimits, {transactionRequestTypeCode: props.txnType});
        if (txnLimitDetails === undefined) {
            setTxnMaxLimit(reduxState.UserDetails.availableBalance);
        } else {
            setTxnMaxLimit(txnLimitDetails.maxTransactionAmountLimit || 0);
        }
    };

    const changingAmount = (value) => {
        const numberReg = new RegExp('^\\d*\\.?\\d*$');
        const valid = numberReg.test(value);

        if (valid === false && value !== '') {
            return;
        }
        if (value === '') {
            setInputFieldVal('');
            setAmount('0.00');
            return;
        }


        if (props.decimalFormatted === false) {
            amountToSend.current = value;
            if (calculateLimitProgress(value).reachMax === false) {
                setInputFieldVal(value);
                setAmount(Util.Functions.MoneyFormat(value));
            } else {
                Util.Functions.ShakeAnimation(shakeAnimation);
            }
            return;
        }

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


        if (calculateLimitProgress().reachMax === false) {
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
            enteredAmt = amt.replace(',', '');
        } else {
            enteredAmt = amount.replace(',', '');
        }
        enteredAmt = parseFloat(enteredAmt);

        const balance = reduxState.UserDetails.availableBalance;
        const remaining = parseFloat(consumedLimit);
        const max = txnMaxLimit;
        const percentage = ((enteredAmt + remaining) / max) * 100;

        return ({
            percentage: percentage > 100 ? 100 : percentage,
            reachMax: percentage > 100,
        });
    };

    /**
     * called when we change the switch
     * @type {function(*=): void}
     */
    const onFeesChange = React.useCallback((value) => {
        setIncludeFeesFlag(value);
    }, []);

    const onPurposeChange = (type: '', value) => {
        console.log('Type: ', type, value);
    };

    const showLimitsInfoToggle = () => {
        setShowInfoLimit(!showInfoLimit);
    };

    const onSubmit = React.useCallback((values) => {
        if (amount <= 0) {
            Util.Functions.ShakeAnimation(shakeAnimation);
            return Promise.resolve();
        }
        textRef.current.blur();
        props.action(amountToSend.current, amount, {
            note: values.note,
            description: values.description,
            purposeOfTransfer: values.purposeOfTransfer,
        });
        return Promise.resolve();
    }, [textRef, amount]);


    return (
        <View style={style.container}>
            <AppHeader headerText={props.headerTitle} leftIcon={{icon: props.closeIcon, action: props.closeAction}}
                       rightIcon={[{icon: 'Info', fill: AppStyles.base_color_10, action: showLimitsInfoToggle}]}/>
            <TextInput
                style={style.textinput}
                value={inputFieldVal}
                autoFocus={true}
                ref={textRef}
                blurOnSubmit={false}
                keyboardType={Platform.OS == 'android' ? 'numeric' : 'numeric'}
                onChangeText={changingAmount}
            />

            <View style={style.moneyContainer}>
                <Text size={6} weight={'regular'} style={{textAlign: 'center'}}>
                    {t('topUp.enterAmt')}
                </Text>
                <TouchableWithoutFeedback onPress={() => textRef.current.focus()}>
                    <Animated.View style={{
                        flexDirection: 'row', justifyContent: 'center', marginTop: 10, transform: [{
                            translateX: shakeAnimation.interpolate({
                                inputRange: [0, 0.33, 0.66, 1],
                                outputRange: [0, -20, 20, 0],
                            }),
                        }],
                    }}>
                        <Amount amount={amount} currency={'SAR'} amountStyle={{fontSize: Util.Functions.FontSize(15)}}/>
                    </Animated.View>
                </TouchableWithoutFeedback>
            </View>
            {
                props.showAccountInfo &&
                <ProgressBar startColor={'red'} endColor={'blue'} percentage={`${calculateLimitProgress().percentage}%`}
                             style={{borderRadius: 0}}/>
            }
            <Form onSubmit={onSubmit} initialValues={{}}>
                {
                    ({handleSubmit, isSubmitting}) => (
                        <FormBody handleKeyboard={true}>
                            <View style={{flex: 1}}>
                                {
                                    props.showAccountInfo &&
                                    <View>
                                        <View style={style.row}>
                                            <Text size={4}>
                                                {t('topUp.remaining')}: {Util.Functions.MoneyFormat(txnMaxLimit - consumedLimit)}
                                            </Text>
                                            <Text size={4}>
                                                {t('topUp.max')}: {Util.Functions.MoneyFormat(txnMaxLimit)}
                                            </Text>
                                        </View>
                                        <View style={style.row}>

                                            <Text size={4} style={{}}>
                                                {t('topUp.currentBalance')}
                                            </Text>

                                            <Amount
                                                amount={Util.Functions.MoneyFormat(parseFloat(reduxState.UserDetails.availableBalance))}
                                                amountStyle={{fontSize: Util.Functions.FontSize(4)}}
                                                currencyStyle={{fontSize: Util.Functions.FontSize(0)}}
                                                currency={'SAR'}/>
                                        </View>
                                        {
                                            props.showIncludeFeesToggle === true &&
                                            <View style={style.row}>

                                                <Text size={4} style={{}}>
                                                    {t('topUp.includeFees')}
                                                </Text>
                                                <Switcher value={includeFeesFlag} upperFunction={onFeesChange}/>
                                            </View>
                                        }
                                    </View>
                                }
                                {
                                    props.message ?
                                        <View style={{
                                            borderRadius: 5,
                                            backgroundColor: `rgba(${Util.Functions.HexToRgb(AppStyles.supporting_color_3)},0.2)`,
                                            paddingVertical: 10,
                                            paddingHorizontal: 5,
                                        }}>
                                            <Text size={4} weight={'regular'}
                                                  style={{
                                                      textAlign: 'center',
                                                  }}>{props.message}</Text>
                                        </View>
                                        : null
                                }
                                {
                                    props.txnType === Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST &&
                                    <Field name={'description'} label={'Note'}
                                           component={InputField}/>
                                }
                                {
                                    [
                                        Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
                                        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
                                        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_DYNAMIC_QR,
                                        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_STATIC_QR,
                                        Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
                                    ].indexOf(props.txnType) > -1 &&
                                    <Field name={'purposeOfTransfer'} label={t('general.purposeOfTransfer')}
                                           component={SelectInput}
                                           options={[{label: 'Testing', value: '001'}]}/>
                                }
                                <Button style={style.butt} label={t('general.submit')} action={handleSubmit}
                                        disabled={isSubmitting || props.disableButton || loading}/>
                            </View>
                        </FormBody>
                    )
                }
            </Form>
            {
                showInfoLimit === true &&
                <EnterAmount_LimitInfo onClose={showLimitsInfoToggle} infoLimit={infoLimitsDetails.current}/>
            }
        </View>
    );
};

Pages_EnterAmt.defaultProps = {
    headerTitle: 'Top UP',
    currency: 'SAR',
    showAccountInfo: true,
    closeIcon: 'Back',
    decimalFormatted: false,
    disableButton: false,
};
export default Pages_EnterAmt;
