// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import style from './style';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import Icon from '../Icons';
import {Amount} from '../Amount';
import {ConfirmSlider} from '../ConfirmSlider';
import {SliderModal} from '../SliderModal';
import {useTranslation} from 'react-i18next';
import type {CreditCardDetailsType} from '../../util/types';
import {Util} from '../../util';
import {Button_Icon} from '../Button.Icon';
import {ActivityIndicator} from '../ActivityIndicator';
import InputField from '../inputFields/TextInputField';

type Props = {
    isConfirmDisabled: boolean,
    amt: string,
    fees: { fee: number, vat: number, total: number },
    onClose: ()=>void,
    selectedCardDetails: CreditCardDetailsType | null,
    changeCard: ()=>void,
    addNewCardAction: ()=>void,
    onConfirm: ()=>void,
    setSelectedCard: ()=>void
};
export const TopupProcess_ConfirmStep = (props: Props) => {
    const {t} = useTranslation();
    const [cvv, setCvv] = React.useState('');
    const onClose = React.useCallback(() => {
        props.onClose();
    }, []);

    React.useEffect(() => {
        if (props.selectedCardDetails !== null && props.fees === null) {
            setCvv('');
        }
    }, [props.selectedCardDetails, props.fees]);
    const cvvSetter = (value) => {
        props.setSelectedCard(value);
        setCvv(value);
    };


    const renderCardType = (cardNum) => {
        const icon = Util.Functions.RenderCardTypeIcon(cardNum, 30, '#000');
        if (icon) {
            return (
                <View style={{marginRight: 10}}>
                    {icon}
                </View>
            );

        } else {
            return null;
        }
    };

    return (
        <>
            <View style={style.padding}>
                <View style={style.row}>
                    <Text size={8} weight={'regular'}
                          style={{color: AppStyles.primary_color_1}}>{t('topUp.topupPayment')}</Text>
                    <Button_Icon icon={'Cancel'} color={AppStyles.base_color_3} size={15} onPress={onClose}
                                 style={style.closeIconContainer}/>
                </View>
                <View style={style.row}>
                    <View>
                        <Text size={2} weight={'light'} style={{color: AppStyles.base_color_5, marginBottom: 5}}>
                            {t('topUp.method')}
                        </Text>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                            {t('topUp.debitCredit')}
                        </Text>
                    </View>
                    {
                        props.allowPaymentMethodSelection &&
                        <Icon name={'RightArrow'} width={15} height={15} fill={'black'}/>
                    }
                </View>
                <TouchableOpacity style={style.row}
                                  onPress={props.selectedCardDetails === null ? props.addNewCardAction : props.changeCard}>
                    <View>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1, marginBottom: 5}}>
                            {
                                props.selectedCardDetails === null ? t('topUp.noCardAvailable') : props.selectedCardDetails.isSavedCard ? props.selectedCardDetails.savedCardInfo.cardAlias : props.selectedCardDetails.cardHolderName
                            }
                        </Text>
                        {
                            props.selectedCardDetails !== null &&
                            <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                                {props.selectedCardDetails.isSavedCard ? props.selectedCardDetails.savedCardInfo.maskedCardNumber :
                                    `******${props.selectedCardDetails.cardNumber.substring(props.selectedCardDetails.cardNumber.length - 4)}`}
                            </Text>
                        }
                        {props.selectedCardDetails?.isSavedCard &&
                        <InputField
                            name={'cvv'}
                            value={cvv}
                            styleType={1}
                            placeholder={'ccv'}
                            onChange={cvvSetter}
                            type={'text'}
                            keyboardType={'numeric'}
                            maxLength={3}/>}


                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        {
                            props.selectedCardDetails === null ?
                                <Icon name={'AddCircle'} width={40} height={40} fill={AppStyles.primary_color_2}/>
                                :
                                <>
                                    {
                                        renderCardType(props.selectedCardDetails.maskedCardNumber)
                                    }
                                    {/*<Icon name={'Visa'} width={30} height={30} fill={'black'} style={{marginRight: 5}}/>*/}
                                    <TouchableOpacity onPress={props.changeCard}>
                                        <Icon name={'RightArrow'} width={15} height={15} fill={'black'}/>
                                    </TouchableOpacity>
                                </>
                        }
                    </View>
                </TouchableOpacity>
                <View style={[style.row, {borderBottomWidth: 0}]}>
                    <View>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1, marginBottom: 5}}>
                            {t('topUp.availableIn')}
                        </Text>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                            {t('topUp.instant')}
                        </Text>
                    </View>
                </View>
            </View>
            <View style={[style.footerSection, style.padding]}>
                <View style={{flexDirection: 'column'}}>
                    {
                        props.selectedCardDetails === null ? null :
                            props.fees === null ?
                                <ActivityIndicator/>
                                :
                                <>
                                    <View style={style.row}>
                                        <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                            {t('transfer.transferAmt')}
                                        </Text>
                                        <Amount currencyStyle={style.rowSubHeaderColor}
                                                amount={Util.Functions.MoneyFormat(parseFloat(props.amt.replace(/,/g, '')))}
                                                amountStyle={style.rowHeaderColor}
                                                amountSize={4} currencySize={1}/>
                                    </View>
                                    <View style={style.row}>
                                        <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                            {t('transfer.fee')}
                                        </Text>
                                        <Amount currencyStyle={style.rowSubHeaderColor}
                                                amount={Util.Functions.MoneyFormat(props.fees?.fee)}
                                                amountStyle={style.rowHeaderColor}
                                                amountSize={4} currencySize={1}/>
                                    </View>
                                    <View style={style.row}>
                                        <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                            {t('transfer.vat')}
                                        </Text>
                                        <Amount currencyStyle={style.rowSubHeaderColor}
                                                amount={Util.Functions.MoneyFormat(props.fees?.vat)}
                                                amountStyle={style.rowHeaderColor}
                                                amountSize={4} currencySize={1}/>
                                    </View>
                                </>
                    }

                    <View>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1, marginBottom: 5}}/>
                    </View>
                    <View style={{flexDirection: 'column', alignItems: 'flex-end'}}>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_5, marginBottom: 5}}>
                            {t('topUp.amount')}
                        </Text>
                        <Amount amount={props.fees?.total ? props.fees.total : parseFloat(props.amt.replace(/,/g, ''))}
                                currency={t('general.sar')}
                                amountStyle={style.amount}
                                currencyStyle={style.currency}/>
                    </View>
                </View>
                <View style={{width: '90%', alignSelf: 'center'}}>
                    <ConfirmSlider onConfirm={props.onConfirm}
                                   isDisabled={props.isConfirmDisabled || (props.selectedCardDetails.isSavedCard && cvv.length < 3) === true}/>
                </View>
            </View>
        </>
    );
};
