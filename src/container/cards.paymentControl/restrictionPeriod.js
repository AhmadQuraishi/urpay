// @flow
import * as React from "react";
import { Animated, View ,TouchableOpacity } from "react-native";
import Passcode from "../../components/Passcode";
import { Loader } from "../../components/Loader";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { SetLoginProcessDataAction } from "../../redux/redux.actions/loginProcessActions";
import { Util } from "../../util";
import { useTranslation } from "react-i18next";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useDispatch, useSelector } from "react-redux";
import { PrivateRoutes, PublicRoutes } from "../../routes/RoutesList";
import { AppStyles } from "../../App.style";
import { AppHeader } from "../../components/AppHeader";
import { Tabs } from "../../components/Tabs";
import { Cards_CreditCard2 } from "../../components/Cards.CreditCard2";
import style from "../cards/style";
import {Cards_Pockets} from '../cards.pockets';
import Text from '../../components/Text'
import Switcher from '../../components/inputFields/Switcher';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {Cards_CreditCard} from '../../components/Cards.CreditCard';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/Button';
import Icon from '../../components/Icons';
import moment from 'moment';
import {DatePicker} from '../../components/inputFields/DatePicker';


export const Card_RestrictionPeriod = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const { t } = useTranslation();
    const dispatch = useDispatch();

    const onSubmit = async (val) => {

        try {
            const response = await API.API_Calls.Cards.cardRiskPreferencesManage({
                Vpan:props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,
                CustomerCode:reduxState.UserDetails.consumerId,
                CountryRestrictions:[],
                TransactionTypeRestrictions:[],
                DateTimeFrom:val.dateFrom,
                DateTimeTo:val.dateTo,
            })
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
                return;
            } else {
                console.log('j')
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
            return;
        }

    };

    const goBack = () => {
        props.navigation.goBack();
    };

    return (
        <View style={{flex:1}}>
            <AppHeader headerText={t("cards.paymentControl")} leftIcon={{ icon: "Back", action: goBack }}
                       style={{ backgroundColor: AppStyles.primary_color_2 }}/>
            <View style={{paddingVertical:20}}>
                <Text size={6} weight={'bold'} style={{color:AppStyles.base_color_5,marginLeft:20,padding:15}}>SELECTED CARD</Text>
                <View>
                    <Cards_CreditCard2 type={"VISA"}
                                       cardNum={props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan}
                                       userName={props.route.params.cardDetails.cardDetailsList[0].cardDetails.embossingName}
                                       maskPan={props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.maskedPan}
                                       style={style.cards} key={0}


                    />
                    <Cards_Pockets isAmount={true} cardInfo={props.route.params.cardDetails.cardDetailsList[0]} />
                </View>
            </View>
            <View style={{borderTopWidth:1,marginTop:100,borderTopColor:AppStyles.base_color_7,padding:15}}>
                <View style={{
                    borderRadius: 5,
                    backgroundColor: `rgba(${Util.Functions.HexToRgb(AppStyles.supporting_color_3)},0.2)`,
                    paddingVertical: 10,
                    paddingHorizontal: 5,
                    marginBottom:20,
                }}>
                    <Text size={4} weight={'regular'}
                          style={{
                              textAlign: 'center',
                          }}>This spending control features enables our customer to set monthly spending limits againts their cards. Once a monthly limit has been reached, payment requess will be declined for the given month</Text>
                </View>
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: 10
                }}>
                    <Text size={6} type={'label'}>Restriction Period</Text>
                </View>
                    <Form initialValues={{}} onSubmit={onSubmit}>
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
                                           style={{flex: 1, marginRight: 5}}/>

                                    <Field name={'dateTo'} component={DatePicker}
                                           label={'To'} placeholder={'dd-mm-yyyy'}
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
        </View>
    );
};
