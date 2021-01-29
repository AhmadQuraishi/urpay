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


type Props = {
    title: string,
    close: ()=>void,
    onConfirm: ()=>Promise<any>,
};
export const TransferProcess_Confirmation = (props: Props & TransferProcessPropsType): any => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const transferProcessContext: TransferProcessContextTypes = React.useContext(TransferProcessContext);
    const confirmModalRef: any = React.useRef();

    const {t} = useTranslation();
    const {width} = Util.Functions.GetDeviceDimensions();


    const onClose = React.useCallback(() => {
        confirmModalRef.current.onClose();
    }, []);
    const firstPart = React.useCallback(() => {
        switch (props.transferType) {
            case 'requestMoney':
                return 'transfer.requestMoneyFrom';
            default:
                return 'transfer.sendMoneyTo';
        }
    }, [props.transferType]);
    const secondParticipator = React.useCallback(() => {
        switch (props.transferType) {
            case 'requestMoney':
                return 'transfer.to';
            default:
                return 'transfer.from';
        }
    }, [props.transferType]);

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
                                    <Amount
                                        amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails?.txnAmt)}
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
                                <Text size={2} weight={'light'}
                                      style={[style.rowSubHeaderColor, {marginBottom: 10}]}>
                                    {t(firstPart())}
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
                                    transferProcessContext.sendToDetails?.value2 !== null &&
                                    <Text size={2} weight={'regular'} style={[style.rowSubHeaderColor]}>
                                        {transferProcessContext.sendToDetails?.value2}
                                    </Text>
                                }
                            </View>
                            {
                                props.transferType === 'toMobile' && transferProcessContext.notURPayCustomer !== true &&
                                <Icon name={'URPay'} width={35} height={35} fill={AppStyles.primary_color_2}/>
                            }
                        </View>
                        <View style={style.row}>
                            <View>
                                <Text size={2} weight={'light'}
                                      style={[style.rowSubHeaderColor, {marginBottom: 10}]}>
                                    {t('transfer.from')}
                                </Text>
                                <Text size={5} weight={'regular'}
                                      style={[style.rowHeaderColor, {marginVertical: 5}]}>
                                    {t('transfer.account')}
                                </Text>
                                {
                                    reduxState.UserDetails.availableBalance >= 0 ?
                                        <Amount
                                            amount={Util.Functions.MoneyFormat(reduxState.UserDetails.availableBalance)}
                                            amountSize={4}
                                            currencySize={0}
                                            amountStyle={[style.rowHeaderColor]}
                                            currencyStyle={[style.rowHeaderColor]}/>
                                        : <Text size={5} weight={'regular'}>*****</Text>
                                }
                            </View>
                            {
                                <Icon name={'URPay'} width={35} height={35} fill={AppStyles.primary_color_2}/>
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
                                    <View style={style.row}>
                                        <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                            {t('transfer.transferAmt')}
                                        </Text>
                                        <Amount currencyStyle={style.rowSubHeaderColor}
                                                amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails.txnAmt)}
                                                amountStyle={style.rowHeaderColor}
                                                amountSize={4} currencySize={1}/>
                                    </View>
                                    <View style={style.row}>
                                        <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                            {t('transfer.fee')}
                                        </Text>
                                        <Amount currencyStyle={style.rowSubHeaderColor}
                                                amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails.feeAmt)}
                                                amountStyle={style.rowHeaderColor}
                                                amountSize={4} currencySize={1}/>
                                    </View>
                                    <View style={style.row}>
                                        <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                            {t('transfer.vat')}
                                        </Text>
                                        <Amount currencyStyle={style.rowSubHeaderColor}
                                                amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails.vatAmt)}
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
                                            <Amount
                                                amount={Util.Functions.MoneyFormat(transferProcessContext.txnDetails.total)}
                                                currency={t('general.sar')}
                                                amountStyle={style.amount}
                                                currencyStyle={style.currency}/>
                                        </View>
                                    </View>
                                    <View style={{width: '90%', alignSelf: 'center'}}>
                                        <ConfirmSlider placeholder={'Testing'} onConfirm={props.onConfirm}
                                                       isDisabled={props.isConfirmDisabled === true}/>
                                    </View>
                                </>
                        }
                    </View>
                </View>
            </ScrollView>
        </SliderModal>
    );
};
