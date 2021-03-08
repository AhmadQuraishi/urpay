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
import {Pages_CountriesList} from '../../components/Page.CountriesList';
import {SelectInput} from '../../components/inputFields/SelectInput';
import {Pages_URPayContacts} from '../../components/Pages.URPayContacts';
import {SliderModal} from '../../components/SliderModal';


export const Card_PaymentControl = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const [showCounrtySelection,setShowCounrtySelection] = React.useState(false)
    const [CounrtySelection,setCounrtySelection] = React.useState(  [])
    const [atm,setATM] = React.useState(  false)
    const [ecommerce,setEcommerce] = React.useState(false);
    const countriesModalRef = React.useRef()
    const isFirstTime = React.useRef(true)


    React.useEffect(() => {
        isFirstTime.current = false
        callAPI()
    }, []);

    React.useEffect(() => {
        if (isFirstTime.current === false) {
            onSubmit()
        }
    }, [atm,ecommerce,CounrtySelection]);


    const toggleCounrtySelection = () => {
        setShowCounrtySelection(!showCounrtySelection);
    };

    const switchlist =[
        {
            value:atm,
            function:(val)=>setATM(val),
            label:'Enable ATM cash withdrawal',
        },
        {
            value:ecommerce,
            function:(val)=>setEcommerce(val),
            label:'Enable E-commerce transactions',
        },
    ]

    const setTransactionPrefrence = () => {
          let array = [];
          if (atm === true) {
              array.push('1')
          }
        if (ecommerce === true) {
            array.push('3')
        }
        return array
    }
    const spendingLimit = () => {
        props.navigation.push(PrivateRoutes.CARDS.SPENDING_LIMIT_FORM,{cardDetails:props.route.params.cardDetails})
    };

    const restrictionPeriod = () => {
        props.navigation.push(PrivateRoutes.CARDS.RESTRICTION_PERIOD,{cardDetails:props.route.params.cardDetails})
    };

    const onSubmit = async () => {
        try {
            const response = await API.API_Calls.Cards.cardRiskPreferencesManage({
                Vpan:props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,
                CustomerCode:reduxState.UserDetails.consumerId,
                CountryRestrictions:CounrtySelection,
                TransactionTypeRestrictions:setTransactionPrefrence(),
                DateTimeFrom:"2021-03-06T10:05:11.000Z",
                DateTimeTo:"2021-03-10T10:05:11.000Z",
            })
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
                return;
            } else {
               console.log(response.body)
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
            return;
        }
    }

    const closeCountriesPage = (countries) => {
        if (countries) {
            setCounrtySelection(countries);
        }
        countriesModalRef.current.onClose();
    };

  const callAPI = async () => {
        try {
            const response = await API.API_Calls.Cards.cardRiskPreferencesInquiry({
                cardId:props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan
            })
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
                return;
            } else {
                console.log(response.body)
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
                               <Cards_Pockets cardInfo={props.route.params.cardDetails.cardDetailsList[0]} />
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
                <TouchableOpacity style={{flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 10,
                    padding: 10}}
                    onPress={spendingLimit}
                >
                    <Text size={6} >Enable spending limit</Text>
                    <View style={{flexDirection: 'row', alignItems:'center'}} >
                        <Icon name={'Next'} width={15} height={15} fill={AppStyles.base_color_4}/>
                    </View>
                </TouchableOpacity>
                    {switchlist.map(item=>{
                            return(
                                <View style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    marginBottom: 10,
                                    padding: 10
                                }}>
                            <Text size={6} type={'label'}>{item.label}</Text>
                            <Switcher value={item.value}
                                      upperFunction={item.function}/>
                                </View>
                            )
                        })
                    }
                <TouchableOpacity
                    onPress={toggleCounrtySelection}
                    style={{flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 10,
                    padding: 10}}>
                    <Text size={6} >International card usage</Text>
                    <View style={{flexDirection: 'row', alignItems:'center'}} >
                        <Text size={4} style={{color:AppStyles.base_color_4}} >{CounrtySelection.length} Countries</Text>
                        <Icon name={'Next'} width={15} height={15} fill={AppStyles.base_color_4}/>
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={{flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 10,
                    padding: 10}}
                   onPress={restrictionPeriod}
                >
                    <Text size={6} >Restriction Period</Text>
                    <View style={{flexDirection: 'row', alignItems:'center'}} >
                        <Icon name={'Next'} width={15} height={15} fill={AppStyles.base_color_4}/>
                    </View>
                </TouchableOpacity>
            </View>
            {
                showCounrtySelection === true &&
                <SliderModal ref={countriesModalRef} onClose={toggleCounrtySelection} isModal={true}
                             closeOnClickOutside={false}
                             heightSizes={[Util.Functions.GetDeviceDimensions().height]} selectedHeightIndex={1}>
                <Pages_CountriesList  onSubmit={onSubmit} selectedCountriesList={CounrtySelection}
                                     close={closeCountriesPage}/>
                </SliderModal>
            }


            {/*<Form initialValues={{*/}
            {/*    atm:false,*/}
            {/*    ecommerce:false,*/}
            {/*    internalCards:false,*/}
            {/*}}  onSubmit={onSubmit}>*/}
            {/*    {*/}
            {/*        ({handleSubmit, isSubmitting}) =>  (*/}
            {/*            <FormBody handleKeyboard={true}>*/}
            {/*                <View style={{*/}
            {/*                    flexDirection: 'row',*/}
            {/*                    justifyContent: 'space-between',*/}
            {/*                    alignItems: 'center',*/}
            {/*                    marginBottom: 10,*/}
            {/*                    padding: 10*/}
            {/*                }}>*/}
            {/*                    <Text size={6} type={'label'}>{switchlist[0].label}</Text>*/}
            {/*                    <Field name={'atm'} component={Switcher}*/}
            {/*                           upperFunction={switchlist[0].function} />*/}
            {/*                </View>*/}
            {/*                <View style={{*/}
            {/*                    flexDirection: 'row',*/}
            {/*                    justifyContent: 'space-between',*/}
            {/*                    alignItems: 'center',*/}
            {/*                    marginBottom: 10,*/}
            {/*                    padding: 10*/}
            {/*                }}>*/}
            {/*                    <Text size={6} type={'label'}>{switchlist[1].label}</Text>*/}
            {/*                    <Field name={'ecommerce'} component={Switcher}*/}
            {/*                           upperFunction={switchlist[1].function} />*/}
            {/*                </View>*/}

            {/*            </FormBody>*/}
            {/*        )*/}
            {/*    }*/}
            {/*</Form>*/}

        </View>
    );
};



