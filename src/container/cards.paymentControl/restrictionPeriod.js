// @flow
import * as React from "react";
import { Animated, View ,TouchableOpacity } from "react-native";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { Util } from "../../util";
import { useTranslation } from "react-i18next";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import { AppStyles } from "../../App.style";
import { AppHeader } from "../../components/AppHeader";
import { Cards_CreditCard2 } from "../../components/Cards.CreditCard2";
import style from "../cards/style";
import {Cards_Pockets} from '../cards.pockets';
import Text from '../../components/Text'
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {Field} from 'formik';
import Button from '../../components/Button';
import Icon from '../../components/Icons';
import moment from 'moment';
import {DatePicker} from '../../components/inputFields/DatePicker';
import {ActivityIndicator} from '../../components/ActivityIndicator';


export const Card_RestrictionPeriod = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const { t } = useTranslation();
    const [formData,setFormData] = React.useState<{ DateTimeFrom:string,DateTimeTo:string,allowedCountries: string[],transactions:{atm:boolean, eComm:boolean}}>({})
    const dispatch = useDispatch();

    React.useEffect(() => {
        callAPI();
    },[]);

    const callAPI = async () => {
        try {
            const response = await API.API_Calls.Cards.cardRiskPreferencesInquiry({
                cardId: props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            } else {
                setFormData({DateTimeFrom:getDate(response.body.DateTimeFrom).format('DD/MM/YYY'),
                    DateTimeTo:getDate(response.body.DateTimeTo).format('DD/MM/YYY'),
                    allowedCountries:response.body.allowedCountries,
                    transactions:response.body.transactions,
                });
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode,e), 'warning'));
            return;
        }
    };

    const setTransactionPrefrence = () => {
        let array = [];
        if (formData.transactions.atm === true) {
            array.push('1');
        }
        if (formData.transactions.eComm === true) {
            array.push('3');
        }
        return array;
    };

    const onSubmit = async (val) => {
        try {
            const response = await API.API_Calls.Cards.cardRiskPreferencesManage({
                Vpan:props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,
                CustomerCode:reduxState.UserDetails.consumerId,
                CountryRestrictions:formData?.allowedCountries,
                TransactionTypeRestrictions:setTransactionPrefrence(),
                DateTimeFrom:val.dateFrom,
                DateTimeTo:val.dateTo,
            })
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
                return;
            } else {
                dispatch(SetToast('Restriction Period has been updated successfully', "success"));
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
            return;
        }

    };
    const getDate = (dateTime) => {
        const time = dateTime;
        const date = new Date(time);
        return date
    }

    const goBack = () => {
        props.navigation.goBack();
    };

    return (
        <View style={{flex:1,backgroundColor:AppStyles.body_bg_color_4}}>
            {formData === null ?
                <ActivityIndicator></ActivityIndicator>
                :
                <>
                    <AppHeader headerText={t("cards.paymentControl")} leftIcon={{icon: "Back", action: goBack}}
                               style={{backgroundColor: AppStyles.primary_color_2}}/>
                    <View style={{paddingVertical: 20}}>
                        <Text size={6} weight={'bold'}
                              style={{color: AppStyles.base_color_5, marginLeft: 20, padding: 15}}>SELECTED CARD</Text>
                        <View>
                            <Cards_CreditCard2 type={"VISA"}
                                               cardNum={props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan}
                                               userName={props.route.params.cardDetails.cardDetailsList[0].cardDetails.embossingName}
                                               maskPan={props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.maskedPan}
                                               style={style.cards} key={0}


                            />
                            <Cards_Pockets cardInfo={props.route.params.cardDetails}
                                           cardStatus={props.route.params.cardDetails.cardDetailsList[0].cardDetails.cardStatus}
                                           cardProdact={props.route.params.cardDetails.cardDetailsList[0].cardProduct.productCode}
                                           cardType={props.route.params.cardDetails.cardDetailsList[0].cardDetails.userData}
                                           accountDetailsList={props.route.params.cardDetails.accountDetailsList}/>

                        </View>
                    </View>
                    <View style={{
                        borderTopWidth: 1,
                        marginTop: 100,
                        borderTopColor: AppStyles.base_color_7,
                        padding: 15
                    }}>
                        <View style={{
                            borderRadius: 5,
                            backgroundColor: `rgba(${Util.Functions.HexToRgb(AppStyles.supporting_color_3)},0.2)`,
                            paddingVertical: 10,
                            paddingHorizontal: 5,
                            marginBottom: 20,
                        }}>
                            <Text size={4} weight={'regular'}
                                  style={{
                                      textAlign: 'center',
                                  }}>The payment controls applied against the card will take into effect based on the restriction period set below.</Text>
                        </View>
                        <View style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: 10
                        }}>
                            <Text size={6} type={'label'}>Restriction Period</Text>
                        </View>
                        <Form initialValues={{dateFrom:formData.DateTimeFrom,dateTo:formData.DateTimeTo}}
                              onSubmit={onSubmit}>
                            {({handleSubmit}) => (
                                <FormBody handleKeyboard={false} backgroundColor={'transparent'}>
                                    <View style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        marginBottom: 20,
                                    }}>
                                        <Field name={'dateFrom'} component={DatePicker}
                                               label={'From'} placeholder={'dd-mm-yyyy'}
                                               initialDate={formData.DateTimeFrom}
                                               style={{flex: 1, marginRight: 5}}/>

                                        <Field name={'dateTo'} component={DatePicker}
                                               label={'To'} placeholder={'dd-mm-yyyy'}
                                               initialDate={formData.DateTimeTo}
                                               style={{flex: 1, marginLeft: 5}}/>
                                        <View style={{marginTop: 20, marginLeft: 5}}>
                                            <Icon fill={AppStyles.base_color_4} name={'Calender'} width={20}
                                                  height={20}
                                                  style={{marginTop: 8}}/>
                                        </View>
                                    </View>
                                    <Button label={'Apply'} action={handleSubmit} style={'primary'}/>
                                </FormBody>
                            )
                            }
                        </Form>
                    </View>
                </>
            }
        </View>

    );
};
