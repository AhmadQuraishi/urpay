// @flow
import * as React from 'react';
import {ScrollView, TouchableOpacity, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import style from './style';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import Icon from '../Icons';
import {Amount} from '../Amount';
import {ConfirmSlider} from '../ConfirmSlider';
import type {TransferProcessContextTypes, TransferProcessPropsType} from './index';
import {TransferProcessContext} from './index';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useSelector} from 'react-redux';
import {ActivityIndicator} from '../ActivityIndicator';
import {Util} from '../../util';
import {SliderModal} from '../SliderModal';
import CustomToast from '../customToast';
import {Button_Icon} from '../Button.Icon';


type Props = {
    forwardRef: any,
    title: string,
    close: ()=>void,
    onConfirm: ()=>Promise<any>,
};
export const TransferProcess_Confirmation = (props: Props & TransferProcessPropsType): any => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const transferProcessContext: TransferProcessContextTypes = React.useContext(TransferProcessContext);
    const [enteredAmount, setEnteredAmount] = React.useState();
    const [enteredAmountcurr, setEnteredAmountcurr] = React.useState();

    const {t} = useTranslation();
    const {width, height} = Util.Functions.GetDeviceDimensions();



    const onClose = () => {
        props.forwardRef.current.onClose();
    };

    const renderHeader = () => {
        switch (props.transferType) {
            case 'requestMoney':
            case 'splitBill':
            case 'bulkRequest':
                return t('transfer.paymentRequest');
            case 'issueNewCard':
                return t('transfer.payment');
            default:
                return t('transfer.payment');
        }
    };

    const firstPart = React.useCallback(() => {
        switch (props.transferType) {
            case 'requestMoney':
            case 'splitBill':
                return t('transfer.splitBill');
            case 'bulkRequest':
                return '';
            case 'issueNewCard':
                return t('transfer.service');
            default:
                return t('transfer.sendMoneyTo');
        }
    }, [props.transferType]);

    const secondParticipator = React.useCallback(() => {
        switch (props.transferType) {
            case 'requestMoney':
                return t('transfer.to');
            case 'splitBill':
                return t('transfer.from');
            default:
                return t('transfer.from');
        }
    }, [props.transferType]);
    const modalHeightGenerator = React.useCallback(() => {
        if (height < 600) {
            return 560;
        }
        return 680;
    }, []);

    return (
        <SliderModal ref={props.forwardRef} onClose={props.close} bgColor={AppStyles.body_bg_color_5}
                     heightSizes={[height - AppStyles.header_height]} selectedHeightIndex={1} isModal={false}>
            <View style={{width: width, height: height - AppStyles.header_height}}>
                <View style={[style.row, style.padding, {borderBottomWidth: 0}]}>
                    <View style={style.header}>
                        <Text size={8} weight={'regular'} style={style.headerColor}>
                            {t('transfer.confirm')}
                        </Text>
                        <View style={{marginHorizontal: 10}}>
                            {
                                props.transferType === 'internationalBenef' ?
                                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                        {
                                            transferProcessContext.txnDetails?.estimatedAmount === true &&
                                            <Text size={5} weight={'bold'}
                                                  style={{color: AppStyles.primary_color_2}}>≈</Text>
                                        }
                                        <Amount
                                            amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails?.txnAmt)}
                                            currency={transferProcessContext.txnDetails?.txnCurrency}
                                            amountStyle={[style.headerColor, style.headerAmtStyle]}
                                            currencyStyle={[style.headerColor, style.headerCurrencyStyle]}/>
                                    </View>
                                    : (props.transferType ==='betweenCards'?
                                (props.sendTo.type ==='load'?<Amount
                                        amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails?.toSendAmount)}
                                        currency={transferProcessContext.txnDetails?.toSendCurrency}
                                        amountStyle={[style.headerColor, style.headerAmtStyle]}
                                        currencyStyle={[style.headerColor, style.headerCurrencyStyle]}/>:<Amount
                                        amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails?.txnAmt)}
                                        currency={transferProcessContext.txnDetails?.txnCurrency}
                                        amountStyle={[style.headerColor, style.headerAmtStyle]}
                                        currencyStyle={[style.headerColor, style.headerCurrencyStyle]}/>):<Amount
                                        amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails?.total)}
                                        amountStyle={[style.headerColor, style.headerAmtStyle]}
                                        currencyStyle={[style.headerColor, style.headerCurrencyStyle]}/>)
                            }
                        </View>
                        <Text size={8} weight={'regular'} style={style.headerColor}>
                            {renderHeader()}
                        </Text>
                    </View>
                    <Button_Icon icon={'Cancel'} color={AppStyles.base_color_3} size={15} onPress={onClose}
                                 style={style.closeIconContainer}/>
                </View>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={style.padding}>
                        {
                            props.transferType === 'internationalBenef' && transferProcessContext.txnDetails?.moneyGramBodyDetails ?
                                <View style={{
                                    borderRadius: 5,
                                    backgroundColor: `rgba(${Util.Functions.HexToRgb(AppStyles.supporting_color_3)},0.2)`,
                                    paddingVertical: 10,
                                    paddingHorizontal: 5,
                                }}>

                                    {
                                        transferProcessContext.txnDetails?.estimatedAmount === true ?
                                            <Text size={4} weight={'regular'}
                                                  style={{textAlign: 'center'}}>
                                                Please note due to regulations the recipient will receive
                                                approximately
                                                ≈ {transferProcessContext.txnDetails.moneyGramBodyDetails.feeInfo.estimatedReceiveAmount} {transferProcessContext.txnDetails.moneyGramBodyDetails.feeInfo.estimatedReceiveCurrency}
                                                {'\n\n'}
                                                <Text size={4} weight={'bold'} style={{textAlign: 'center'}}>Exchange
                                                    Rate</Text>
                                                {'\n'}
                                                1SAR
                                                = {transferProcessContext.txnDetails.moneyGramBodyDetails.feeInfo.estimatedExchangeRate} {transferProcessContext.txnDetails.moneyGramBodyDetails.feeInfo.estimatedReceiveCurrency}
                                            </Text>
                                            :
                                            <Text size={4} weight={'regular'}
                                                  style={{textAlign: 'center'}}>
                                                1SAR
                                                = {transferProcessContext.txnDetails.moneyGramBodyDetails.feeInfo.exchangeRateApplied} {transferProcessContext.txnDetails.moneyGramBodyDetails.feeInfo.receiveAmounts.payoutCurrency}
                                            </Text>

                                    }

                                    {
                                        transferProcessContext.txnDetails?.moneyGramBodyDetails?.feeInfo?.receiveAmounts?.totalReceiveTaxes > 0 &&
                                        <>
                                            <Text size={4} weight={'bold'} style={{textAlign: 'center', marginTop: 10}}>
                                                Tax deducted from recipient
                                            </Text>
                                            <Text size={4} weight={'regular'} style={{textAlign: 'center'}}>
                                                {transferProcessContext.txnDetails.moneyGramBodyDetails.feeInfo.receiveAmounts.totalReceiveTaxes} {transferProcessContext.txnDetails.moneyGramBodyDetails.feeInfo.receiveAmounts.payoutCurrency}
                                            </Text>
                                        </>
                                    }

                                    {
                                        transferProcessContext.txnDetails.moneyGramBodyDetails.feeInfo.receiveAmounts.totalReceiveFees > 0 &&
                                        <>
                                            <Text size={4} weight={'bold'} style={{textAlign: 'center', marginTop: 10}}>
                                                Fees deducted from recipient
                                            </Text>
                                            <Text size={4} weight={'regular'} style={{textAlign: 'center'}}>
                                                {transferProcessContext.txnDetails.moneyGramBodyDetails.feeInfo.receiveAmounts.totalReceiveFees} {transferProcessContext.txnDetails.moneyGramBodyDetails.feeInfo.receiveAmounts.payoutCurrency}
                                            </Text>
                                        </>
                                    }
                                </View>
                                : null
                        }
                        {
                            props.transferType === 'betweenCards' ?
                                <View style={{
                                    borderRadius: 5,
                                    backgroundColor: `rgba(${Util.Functions.HexToRgb(AppStyles.supporting_color_3)},0.2)`,
                                    paddingVertical: 10,
                                    paddingHorizontal: 5,
                                }}>

                                    {
                                        props.sendTo?.exchangeAmount === true ?
                                            <Text size={4} weight={'regular'}
                                                  style={{textAlign: 'center'}}>
                                                Please note due to regulations the recipient will receive
                                                approximately
                                                ≈ {props.sendTo.exchangeAmount} {props.sendTo.from.currency}
                                                {'\n\n'}
                                                <Text size={4} weight={'bold'} style={{textAlign: 'center'}}>Exchange
                                                    Rate</Text>
                                                {'\n'}
                                                1SAR
                                                = {props.sendTo.exchangeAmount} {props.sendTo.to.currency}
                                            </Text>
                                            : <>
                                                <Text size={4} weight={'regular'}
                                                      style={{textAlign: 'center'}}>
                                                    {/*Please note due to regulations the recipient will receive*/}
                                                    {/*approximately*/}
                                                    {/*≈ {props.sendTo.amt} {props.sendTo.to.currency}*/}
                                                    {/*{'\n\n'}*/}
                                                    <Text size={4} weight={'bold'} style={{textAlign: 'center'}}>Exchange
                                                        Rate</Text>
                                                    {'\n'}
                                                    {/*1SAR*/}
                                                    {/*= {props.sendTo.exchangeAmount} {props.sendTo.to.currency}*/}
                                                </Text>
                                                <Text size={4} weight={'regular'}
                                                      style={{textAlign: 'center'}}>

                                                    1 SAR
                                                    = {props.sendTo.exchangeRate} {props.sendTo.type==='load'?props.sendTo.to.currency:props.sendTo.from.currency}
                                                </Text>
                                            </>

                                    }


                                </View>
                                : null
                        }
                        <View style={[style.row, {marginBottom: 30}]}>
                            <View>
                                <Text size={2} weight={'light'}
                                      style={[style.rowSubHeaderColor]}>
                                    {firstPart()}
                                </Text>
                                {
                                    transferProcessContext.sendToDetails === null ?
                                        <ActivityIndicator size={'small'}/>
                                        :
                                        <Text size={5} weight={'regular'}
                                              style={[style.rowHeaderColor, {marginVertical: 5}]}>
                                            {transferProcessContext.sendToDetails?.value1}
                                        </Text>
                                }
                                {
                                    transferProcessContext.sendToDetails?.value2 !== undefined &&
                                    <Text size={2} weight={'regular'} style={[style.rowSubHeaderColor]}>
                                        {transferProcessContext.sendToDetails?.value2}
                                    </Text>
                                }
                                {
                                    transferProcessContext.sendToDetails?.value3 !== undefined ?
                                        <Text size={5} weight={'regular'}
                                              style={[style.rowHeaderColor, {marginVertical: 5}]}>
                                            {transferProcessContext.sendToDetails?.value3}
                                        </Text>
                                        : null
                                }
                                {
                                    transferProcessContext.sendToDetails?.value4 !== undefined ?
                                        <Text size={2} weight={'regular'} style={[style.rowSubHeaderColor]}>
                                            {transferProcessContext.sendToDetails?.value4}
                                        </Text>
                                        : null
                                }
                            </View>
                            {
                                props.transferType === 'toMobile' && transferProcessContext.notURPayCustomer !== true &&
                                <Icon name={'URPay'} width={35} height={35} fill={AppStyles.primary_color_2}/>
                            }
                        </View>
                        <View style={{}}>
                            {
                                transferProcessContext?.txnDetails?.contactsList?.length > 0 ?
                                    <View>
                                        <Text size={2} weight={'light'}
                                              style={[style.rowSubHeaderColor]}>
                                            {secondParticipator()}
                                        </Text>

                                        {
                                            transferProcessContext.txnDetails.contactsList.map((contact, index) => {
                                                return (
                                                    <View key={index} style={style.row}>
                                                        <View>
                                                            <Text size={5} weight={'regular'}
                                                                  style={[style.rowHeaderColor, {marginVertical: 5}]}>
                                                                {contact.name}
                                                            </Text>
                                                            <Text size={2} weight={'regular'}
                                                                  style={[style.rowSubHeaderColor]}>
                                                                {contact.mobile}
                                                            </Text>
                                                        </View>
                                                        <View>
                                                            <Amount
                                                                amount={Util.Functions.MoneyFormat(contact.amt)}
                                                                amountSize={4}
                                                                currencySize={0}
                                                                amountStyle={[style.rowHeaderColor]}
                                                                currencyStyle={[style.rowHeaderColor]}/>
                                                        </View>
                                                    </View>
                                                );
                                            })
                                        }
                                    </View>
                                    :
                                    <View>
                                        <Text size={2} weight={'light'}
                                              style={[style.rowSubHeaderColor]}>
                                            {secondParticipator()}
                                        </Text>
                                        <View style={[style.row, {paddingTop: 5}]}>
                                            <View>
                                                <Text size={5} weight={'regular'}
                                                      style={[style.rowHeaderColor, {marginVertical: 5}]}>
                                                    {
                                                        transferProcessContext.sendFromDetails?.value1 ?
                                                            transferProcessContext.sendFromDetails.value1
                                                            : t('transfer.account')
                                                    }
                                                </Text>
                                                <Text size={4} weight={'regular'}
                                                      style={[style.rowHeaderColor, {marginVertical: 5}]}>
                                                    {
                                                        transferProcessContext.sendFromDetails?.value2 ?
                                                            transferProcessContext.sendFromDetails.value2
                                                            :
                                                            reduxState.UserDetails.availableBalance >= 0 ?
                                                                <Amount
                                                                    amount={Util.Functions.MoneyFormat(reduxState.UserDetails.availableBalance)}
                                                                    amountSize={4}
                                                                    currencySize={0}
                                                                    amountStyle={[style.rowHeaderColor]}
                                                                    currencyStyle={[style.rowHeaderColor]}/>
                                                                : <Text size={5} weight={'regular'}>*****</Text>
                                                    }
                                                </Text>
                                            </View>
                                            {
                                                <Icon name={'URPay'} width={35} height={35}
                                                      fill={AppStyles.primary_color_2}/>
                                            }
                                        </View>
                                    </View>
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
                            transferProcessContext.txnDetails === null ? <ActivityIndicator/>
                                :
                                <>
                                    {
                                        transferProcessContext.txnDetails.txnAmt !== null &&
                                        <View style={style.row}>
                                            <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                                {t('transfer.transferAmt')}
                                            </Text>
                                            {
                                                props.transferType === 'internationalBenef'?
                                                    <Amount currencyStyle={style.rowSubHeaderColor}
                                                            amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails.sendAmt)}
                                                            currency={transferProcessContext.txnDetails?.txnCurrency}
                                                            amountStyle={style.rowHeaderColor}
                                                            amountSize={4} currencySize={1}/>
                                                    :(props.transferType === 'betweenCards'?(props.sendTo.type ==='load'?<Amount currencyStyle={style.rowSubHeaderColor}
                                                                                                                                 currency={transferProcessContext.txnDetails?.txnCurrency}
                                                                                                                                 amount={transferProcessContext.txnDetails?Util.Functions.MoneyFormat(transferProcessContext.txnDetails.txnAmt):null}
                                                                                                                                 amountStyle={style.rowHeaderColor}
                                                                                                                                 amountSize={4} currencySize={1}/>:<Amount currencyStyle={style.rowSubHeaderColor}
                                                                                                                                  currency={transferProcessContext.txnDetails?.toSendCurrency}
                                                                                                                                  amount={transferProcessContext.txnDetails?Util.Functions.MoneyFormat(transferProcessContext.txnDetails.toSendAmount):null}
                                                                                                                                  amountStyle={style.rowHeaderColor}
                                                                                                                                  amountSize={4} currencySize={1}/>)
                                                   :
                                                    <Amount currencyStyle={style.rowSubHeaderColor}
                                                            currency={transferProcessContext.txnDetails?.txnCurrency}
                                                            amount={transferProcessContext.txnDetails?Util.Functions.MoneyFormat(transferProcessContext.txnDetails.txnAmt):null}
                                                            amountStyle={style.rowHeaderColor}
                                                            amountSize={4} currencySize={1}/>)
                                            }
                                        </View>
                                    }
                                    <View style={style.row}>
                                        <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                            {t('transfer.fee')}
                                        </Text>
                                        <Amount currencyStyle={style.rowSubHeaderColor}
                                                currency={transferProcessContext.txnDetails?.feeAmtc}
                                                amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails.feeAmt)}
                                                amountStyle={style.rowHeaderColor}
                                                amountSize={4} currencySize={1}/>
                                    </View>
                                    <View style={style.row}>
                                        <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                            {t('transfer.vat')}
                                        </Text>
                                        <Amount currencyStyle={style.rowSubHeaderColor}
                                                currency={transferProcessContext.txnDetails?.vatAmtc}
                                                amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails.vatAmt)}
                                                amountStyle={style.rowHeaderColor}
                                                amountSize={4} currencySize={1}/>
                                    </View>
                                    {
                                        props.transferType === 'internationalBenef' && transferProcessContext.txnDetails.discount > 0 &&
                                        <View style={style.row}>
                                            <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                                Discount
                                            </Text>
                                            <Amount currencyStyle={style.rowSubHeaderColor}
                                                    amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails.discount)}
                                                    amountStyle={style.rowHeaderColor}
                                                    amountSize={4} currencySize={1}/>
                                        </View>
                                    }
                                    <View style={[style.row]}>
                                        <View/>
                                        <View style={{flexDirection: 'column', alignItems: 'flex-end'}}>
                                            <Text size={5} weight={'regular'}
                                                  style={{color: AppStyles.base_color_5, marginBottom: 5}}>
                                                {t('transfer.totalAmt')}
                                            </Text>

                                            <Amount
                                                amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails.total)}
                                                currency={transferProcessContext.txnDetails?.feeAmtc}
                                                amountStyle={style.amount}
                                                currencyStyle={style.currency}/>
                                        </View>
                                    </View>
                                    <View style={{width: '90%', alignSelf: 'center'}}>
                                        <ConfirmSlider onConfirm={props.onConfirm}
                                                       isDisabled={props.isConfirmDisabled === true}/>
                                    </View>
                                </>
                        }
                    </View>
                </ScrollView>
            </View>
        </SliderModal>
    );
};
