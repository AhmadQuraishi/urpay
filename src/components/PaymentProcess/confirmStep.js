// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import style from "./style";
import Text from "../Text";
import {AppStyles} from "../../App.style";
import Icon from "../Icons";
import {Amount} from "../Amount";
import {ConfirmSlider} from "../ConfirmSlider";
import {SliderModal} from "../SliderModal";

type Props = {
    onClose: ()=>void,
    changeCard: ()=>void,
};
export const PaymentProcess_ConfirmStep = (props: Props) => {
    const onClose = React.useCallback(() => {
        props.onClose();
    }, []);

    return (
        <>
            <View style={style.padding}>
                <View style={style.row}>
                    <Text size={8} weight={'regular'} style={{color: AppStyles.primary_color_1}}>Top up
                        payment</Text>
                    <TouchableOpacity style={style.closeIconContainer} onPress={onClose}>
                        <Icon name={'Cancel'} width={15} height={15} fill={AppStyles.base_color_3}/>
                    </TouchableOpacity>
                </View>
                <View style={style.row}>
                    <View>
                        <Text size={2} weight={'light'}
                              style={{color: AppStyles.base_color_5, marginBottom: 5}}>METHOD</Text>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1}}>
                            Debit/Credit Card
                        </Text>
                    </View>
                    {
                        props.allowPaymentMethodSelection &&
                        <Icon name={'RightArrow'} width={15} height={15} fill={'black'}/>
                    }
                </View>
                <View style={style.row}>
                    <View>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1, marginBottom: 5}}>
                            Ali Bashiti
                        </Text>
                        <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                            234 XXXX XXXX
                        </Text>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Icon name={'Visa'} width={30} height={30} fill={'black'} style={{marginRight: 5}}/>
                        <Icon name={'RightArrow'} width={15} height={15} fill={'black'}/>
                    </View>
                </View>
                <View style={style.row}>
                    <View>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1, marginBottom: 5}}>
                            Available In
                        </Text>
                    </View>
                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <Text size={3} weight={'light'} style={{color: AppStyles.base_color_5}}>
                            Instant
                        </Text>
                    </View>
                </View>
            </View>
            <View style={[style.footerSection, style.padding]}>
                <View style={[style.row]}>
                    <View>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_1, marginBottom: 5}}/>
                    </View>
                    <View style={{flexDirection: 'column', alignItems: 'flex-end'}}>
                        <Text size={5} weight={'regular'} style={{color: AppStyles.base_color_5, marginBottom: 5}}>
                            Amount
                        </Text>
                        <Amount amount={223} amountStyle={style.amount} currencyStyle={style.currency}/>
                    </View>
                </View>
                <ConfirmSlider placeholder={'Testing'} onConfirm={() => {
                    console.log('ddd')
                }}/>
            </View>
        </>
    );
};