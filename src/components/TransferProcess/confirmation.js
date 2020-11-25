// @flow
import * as React from 'react';
import {ScrollView, TouchableOpacity, View} from 'react-native';
import {useTranslation} from "react-i18next";
import AsyncStorage from '@react-native-community/async-storage';
import style from "./style";
import Text from "../Text";
import {AppStyles} from "../../App.style";
import Icon from "../Icons";
import {Amount} from "../Amount";
import {ConfirmSlider} from "../ConfirmSlider";
import type {TransferProcessPropsType} from "./index";
import type {ReducerTypes} from "../../redux/redux.reducers";
import {useDispatch, useSelector} from "react-redux";
import {ActivityIndicator} from "../ActivityIndicator";
import API from "../../api";
import {Util} from "../../util";
import {SetToast} from "../../redux/redux.actions/setToast";
import {SliderModal} from "../SliderModal";


type Props = {
    close: ()=>void,
    onConfirm: ()=>Promise<any>,
};
export const TransferProcess_Confirmation = (props: Props & TransferProcessPropsType): any => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const confirmModalRef: any = React.useRef();
    //used to show loader while we are getting txn details and it will contain the txn details once we receive it.
    const [txnDetails, setTxnDetails] = React.useState<{ txnAmt: number, vatAmt: number, feeAmt: number, total: number }>(null);
    const {t} = useTranslation();
    const {width} = Util.Functions.GetDeviceDimensions();


    const onClose = React.useCallback(() => {
        confirmModalRef.current.onClose();
    }, []);
    React.useEffect(() => {
        validateAmt();
    }, []);


    //todo if we need the image of the merchant we have to have to have the image in the QR because if we need to go the open loop SAQR
    const validateAmt = async () => {
        if (props.transferType === 'toMerchant') {
            const consumerId = await AsyncStorage.getItem(Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_ID);
            try {
                const response = await API.API_Calls.Transfers.walletToMerchantValidation({
                    amt: parseFloat(props.amountDetails.amt),
                    consumerId: parseInt(consumerId),
                    currency: 'SAR',
                    paymentType: Util.Constants.PAYMENT_TYPES.PAY,
                    targetTerminalId: parseInt(props.sendTo.id),
                })

                if (response.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                    return;
                }
                const txnAmt = props.amountDetails.amt;
                const txnVat = response.body[0].vatAmt.value;
                const feeCategory = response.body[0].category;
                const feePercentage = response.body[0].percentage;
                const txnFee = response.body[0].feeAmt.value;
                //get total and correct fee amount
                const calculation = Util.Functions.CalculateFees({
                    category: feeCategory,
                    percentage: feePercentage,
                    txnAmt: txnAmt,
                    vatAmt: txnVat,
                    feeAmt: txnFee
                });

                setTxnDetails({
                    txnAmt: Util.Functions.MoneyFormat(txnAmt),
                    vatAmt: Util.Functions.MoneyFormat(txnVat),
                    feeAmt: Util.Functions.MoneyFormat(calculation.fee),
                    total: Util.Functions.MoneyFormat(calculation.total)
                });
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        } else if (props.transferType === 'toWallet') {

        }
    }

    return (
        <SliderModal ref={confirmModalRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                     heightSizes={[680]} selectedHeightIndex={1} isModal={false}>
            <ScrollView>
                <View style={{width: width}}>
                    <View style={style.padding}>
                        <View style={[style.row, {borderBottomWidth: 0}]}>
                            <View style={style.header}>
                                <Text size={8} weight={'regular'} style={style.headerColor}>
                                    {t('transfer.confirm')}
                                </Text>
                                <View style={{marginHorizontal: 10}}>
                                    <Amount amount={props.amountDetails.amt}
                                            amountStyle={[style.headerColor, style.headerAmtStyle]}
                                            currencyStyle={[style.headerColor, style.headerCurrencyStyle]}/>
                                </View>
                                <Text size={8} weight={'regular'} style={style.headerColor}>
                                    {t('transfer.payment')}
                                </Text>
                            </View>
                            <TouchableOpacity style={style.closeIconContainer} onPress={onClose}>
                                <Icon name={'Cancel'} width={15} height={15} fill={AppStyles.base_color_3}/>
                            </TouchableOpacity>
                        </View>
                        <View style={[style.row, {marginBottom: 30}]}>
                            <View>
                                <Text size={2} weight={'light'} style={[style.rowSubHeaderColor, {marginBottom: 10}]}>
                                    {t('transfer.sendMoneyTo')}
                                </Text>
                                <Text size={5} weight={'regular'} style={[style.rowHeaderColor, {marginVertical: 5}]}>
                                    {props.sendTo.value1}
                                </Text>
                                {
                                    props.sendTo.value2 &&
                                    <Text size={2} weight={'regular'} style={[style.rowSubHeaderColor]}>
                                        {props.sendTo.value2}
                                    </Text>
                                }
                            </View>
                            {
                                <Icon name={'LOGO'} width={30} height={30} fill={AppStyles.primary_color_2}/>
                            }
                        </View>
                        <View style={style.row}>
                            <View>
                                <Text size={2} weight={'light'} style={[style.rowSubHeaderColor, {marginBottom: 10}]}>
                                    {t('transfer.from')}
                                </Text>
                                <Text size={5} weight={'regular'} style={[style.rowHeaderColor, {marginVertical: 5}]}>
                                    {t('transfer.account')}
                                </Text>
                                {
                                    reduxState.UserDetails.availableBalance >= 0 ?
                                        <Amount amount={reduxState.UserDetails.availableBalance} amountSize={4}
                                                currencySize={0}
                                                amountStyle={[style.rowHeaderColor]}
                                                currencyStyle={[style.rowHeaderColor]}/>
                                        : <Text size={5} weight={'regular'}>*****</Text>
                                }
                            </View>
                            {
                                <Icon name={'LOGO'} width={30} height={30} fill={AppStyles.primary_color_2}/>
                            }
                        </View>
                        <View style={[style.row, {borderBottomWidth: 0}]}>
                            <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                {t('transfer.availableIn')}
                            </Text>
                            <Text size={5} weight={'regular'} style={[style.rowHeaderColor]}>
                                {t('transfer.instant')}
                            </Text>
                        </View>
                    </View>
                    <View style={[style.footerSection, style.padding]}>
                        {
                            txnDetails === null ? <ActivityIndicator/>
                                :
                                <>
                                    <View style={style.row}>
                                        <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                            {t('transfer.transferAmt')}
                                        </Text>
                                        <Amount currencyStyle={style.rowSubHeaderColor} amount={props.amountDetails.amt}
                                                amountStyle={style.rowHeaderColor}
                                                amountSize={4} currencySize={1}/>
                                    </View>
                                    <View style={style.row}>
                                        <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                            {t('transfer.fee')}
                                        </Text>
                                        <Amount currencyStyle={style.rowSubHeaderColor} amount={txnDetails.feeAmt}
                                                amountStyle={style.rowHeaderColor}
                                                amountSize={4} currencySize={1}/>
                                    </View>
                                    <View style={style.row}>
                                        <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                            {t('transfer.vat')}
                                        </Text>
                                        <Amount currencyStyle={style.rowSubHeaderColor} amount={txnDetails.vatAmt}
                                                amountStyle={style.rowHeaderColor}
                                                amountSize={4} currencySize={1}/>
                                    </View>
                                    <View style={[style.row]}>
                                        <View/>
                                        <View style={{flexDirection: 'column', alignItems: 'flex-end'}}>
                                            <Text size={5} weight={'regular'}
                                                  style={{color: AppStyles.base_color_5, marginBottom: 5}}>
                                                {t('transfer.totalAmt')}
                                            </Text>
                                            <Amount amount={txnDetails.total} currency={t('general.sar')}
                                                    amountStyle={style.amount}
                                                    currencyStyle={style.currency}/>
                                        </View>
                                    </View>
                                    <ConfirmSlider placeholder={'Testing'} onConfirm={props.onConfirm}
                                                   isDisabled={props.isConfirmDisabled === true}/>
                                </>
                        }
                    </View>
                </View>
            </ScrollView>
        </SliderModal>
    );
};
