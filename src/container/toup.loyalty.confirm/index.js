// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import API from '../../api';
import {AppStyles} from '../../App.style';
import {SliderModal} from '../../components/SliderModal';
import {useTranslation} from 'react-i18next';
import style from './style';
import Text from '../../components/Text';
import {Button_Icon} from '../../components/Button.Icon';
import Icon from '../../components/Icons';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {Amount} from '../../components/Amount';
import {Util} from '../../util';
import {ConfirmSlider} from '../../components/ConfirmSlider';

type Props = {
    amt: string,
    onClose: ()=>void,
};
export const Topup_Loyalty_Confirm = (props: Props): React.Node => {
    const {t} = useTranslation();
    const modalRef = React.useRef();
    const {width, height} = Util.Functions.GetDeviceDimensions();
    const [txnDetails, setTxnDetails] = React.useState<{ vat: string, fees: string, total: string }>(null);


    React.useEffect(() => {

    }, []);


    const validateTxn = async () => {
        try {
            // API.API_Calls.Payments.loyaltyPointTopupValidate({amount:})
        } catch (e) {

        }
    };


    return (
        <SliderModal ref={modalRef} onClose={props.close} bgColor={AppStyles.base_color_10}
                     isModal={false}
                     heightSizes={[600, height]} selectedHeightIndex={1}>

            <View style={style.padding}>
                <View style={style.row}>
                    <Text size={8} weight={'regular'}
                          style={{color: AppStyles.primary_color_1}}>{t('topUp.topupPayment')}</Text>
                    <Button_Icon icon={'Cancel'} color={AppStyles.base_color_3} size={15} onPress={props.onClose}
                                 style={style.closeIconContainer}/>
                </View>
                <View style={style.row}>
                    <View>
                        <Text size={2} weight={'light'} style={{color: AppStyles.base_color_5, marginBottom: 5}}>
                            {t('topUp.method')}
                        </Text>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                            Loyalty Points
                        </Text>
                    </View>
                </View>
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
                        txnDetails === null ?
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
                                            amount={Util.Functions.MoneyFormat(txnDetails.fees)}
                                            amountStyle={style.rowHeaderColor}
                                            amountSize={4} currencySize={1}/>
                                </View>
                                <View style={style.row}>
                                    <Text size={2} weight={'light'} style={[style.rowSubHeaderColor]}>
                                        {t('transfer.vat')}
                                    </Text>
                                    <Amount currencyStyle={style.rowSubHeaderColor}
                                            amount={Util.Functions.MoneyFormat(txnDetails.vat)}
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
                    <ConfirmSlider placeholder={'Testing'} onConfirm={props.onConfirm}
                                   isDisabled={props.isConfirmDisabled === true}/>
                </View>
            </View>

        </SliderModal>
    );
};
