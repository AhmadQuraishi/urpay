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


export const Card_SpendingLimitForm = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const { t } = useTranslation();
    //const [cardsDetails, setCardsDetails] = React.useState(props.route.params.cardDetails);
    const dispatch = useDispatch();
    const [switchList,setSwitch] = React.useState(false);

    const onSubmit = async () => {
              return;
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
                    marginBottom: 10,
                    padding: 10
                }}>
                    <Text size={6} type={'label'}>Enable spending limit</Text>
                    <Switcher value={switchList}
                              upperFunction={(val)=>setSwitch(val)}/>
                </View>
                {
                    switchList &&
                    <Form initialValues={{}} onSubmit={onSubmit}>
                        {({handleSubmit, isSubmitting}) => (
                            <FormBody handleKeyboard={false} backgroundColor={'transparent'}>
                                <Field name={'spendingLimit'} component={InputField} label={'Monthly spending limit'}
                                       placeholder={'Please enter amount'} style={{marginBottom: 10, flex: 1}}/>
                                <Button label={'Confirm'} action={handleSubmit} style={'primary'}/>
                            </FormBody>
                        )
                        }
                    </Form>
                }
            </View>
        </View>
    );
};
