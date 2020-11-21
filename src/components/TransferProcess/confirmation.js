// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {useTranslation} from "react-i18next";
import style from "./style";
import Text from "../Text";
import {AppStyles} from "../../App.style";
import Icon from "../Icons";
import {Amount} from "../Amount";
import {ConfirmSlider} from "../ConfirmSlider";


type Props = {
    close: ()=>Void,
};
export const TransferProcess_Confirmation = (props: Props) => {
    const {t} = useTranslation();

    const onClose = React.useCallback(() => {
        props.onClose();
    }, []);

    return (
        <>
            <View style={style.padding}>
                <View style={[style.row, {borderBottomWidth: 0}]}>
                    <View style={style.header}>
                        <Text size={8} weight={'regular'} style={style.headerColor}>
                            {t('transfer.confirm')}
                        </Text>
                        <View style={{marginHorizontal: 10}}>
                            <Amount amount={344} amountStyle={[style.headerColor, style.headerAmtStyle]}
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
                            Ali Bashiti
                        </Text>
                        <Text size={2} weight={'regular'} style={[style.rowSubHeaderColor]}>
                            +966505505050
                        </Text>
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
                            Ali Bashiti
                        </Text>
                        <Amount amount={344.00} amountSize={4} currencySize={0} amountStyle={[style.rowHeaderColor]}
                                currencyStyle={[style.rowHeaderColor]}/>
                    </View>
                    {
                        <Icon name={'LOGO'} width={30} height={30} fill={AppStyles.primary_color_2}/>
                    }
                </View>
                <View style={[style.row,{borderBottomWidth:0}]}>
                    <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                        {t('transfer.availableIn')}
                    </Text>
                    <Text size={5} weight={'regular'} style={[style.rowHeaderColor]}>
                        {t('transfer.instant')}
                    </Text>
                </View>
            </View>
            <View style={[style.footerSection, style.padding]}>
                <View style={style.row}>
                    <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                        {t('transfer.transferAmt')}
                    </Text>
                    <Amount currencyStyle={style.rowSubHeaderColor} amount={'233.234'} amountStyle={style.rowHeaderColor}
                            amountSize={4} currencySize={1}/>
                </View>
                <View style={style.row}>
                    <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                        {t('transfer.fee')}
                    </Text>
                    <Amount currencyStyle={style.rowSubHeaderColor} amount={'233.234'} amountStyle={style.rowHeaderColor}
                            amountSize={4} currencySize={1}/>
                </View>
                <View style={style.row}>
                    <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                        {t('transfer.vat')}
                    </Text>
                    <Amount currencyStyle={style.rowSubHeaderColor} amount={'233.234'} amountStyle={style.rowHeaderColor}
                            amountSize={4} currencySize={1}/>
                </View>
                <View style={[style.row]}>
                    <View>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1, marginBottom: 5}}/>
                    </View>
                    <View style={{flexDirection: 'column', alignItems: 'flex-end'}}>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_5, marginBottom: 5}}>
                            {t('transfer.totalAmt')}
                        </Text>
                        <Amount amount={props.amt} currency={t('general.sar')} amountStyle={style.amount}
                                currencyStyle={style.currency}/>
                    </View>
                </View>
                <ConfirmSlider placeholder={'Testing'} onConfirm={props.onConfirm}
                               isDisabled={props.isConfirmDisabled === true}/>
            </View>
        </>
    );
};
