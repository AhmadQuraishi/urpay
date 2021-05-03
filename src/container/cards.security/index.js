// @flow
import * as React from 'react';
import {Animated, View, ScrollView} from 'react-native';
import Passcode from '../../components/Passcode';
import {Loader} from '../../components/Loader';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes, PublicRoutes} from '../../routes/RoutesList';
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import Text from "../../components/Text";
import {Tabs} from '../../components/Tabs';
import {Cards_CreditCard2} from '../../components/Cards.CreditCard2';
import {Cards_Pockets} from '../cards.pockets';
import style from '../cards/style';
import {Field} from 'formik';
import i18n from '../../i18next/i18n';
import Button from '../../components/Button';
import {Cards_Management} from "../cards.management";
import {Cards_Actions} from "../cards.actions";
import {SetIsTabsShowing} from "../../redux/redux.actions/setIsMenuShow";
import {ActivityIndicator} from "../../components/ActivityIndicator";
import Card from "../../components/Card";
import Switcher from "../../components/inputFields/Switcher";


type Props = {
    vPan:string,



};

export const Card_Security = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const [formState, setFormState] = React.useState<{ DateTimeFrom:string,DateTimeTo:string,allowedCountries: string[],transactions:{atm:boolean, eComm:boolean}}>({allowedCountries:[],transactions:{atm:true,eComm:true}})
    const [cardsDetails, setCardsDetails] = React.useState();
    const isFirstTime = React.useRef(false);


    React.useEffect(() => {
        callAPI();
    }, []);

    React.useEffect(() => {
        if (isFirstTime.current){
            onSubmit();
        }
    }, [formState]);


    const goBack = () => {
        props.navigation.goBack();
    };
    const onlineTransaction = () => {

    };
    const atmWithdraw = () => {

    };
    const contactlessPayment = () => {

    };
    const swipePayment = () => {

    };
    const callAPI = async () => {
        try {
            const response = await API.API_Calls.Cards.cardRiskPreferencesInquiry({
                cardId: props.route.params.vPan,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                return;
            } else {
                setFormState(response.body);
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode,e), 'warning'));
            return;
        }
    };

    const switcherAction = (type, value) => {
        isFirstTime.current = true;
        let formStateCopy;
        switch (type) {
            case 'atm':
                formStateCopy = {...formState,transactions:{...formState.transactions,atm:value}};
                break;
            case 'ecomm':
                formStateCopy = {...formState,transactions:{...formState.transactions,eComm:value}};
                break;
            // case 'countries':
            //     formStateCopy = {...formState,allowedCountries:value};
            //     break;
        };
        setFormState(formStateCopy);
    };



const securityList=[{label:"ATM Withdraw",desc:"Withdraw cash from card accounts",action:atmWithdraw},
    {label:"Contactless Payment",desc:"Make payments without PIN",action:contactlessPayment},
    {label:"Online Transactions",desc:"Allow payments for online transactions",action:onlineTransaction},
    {label:"Swipe Payments",desc:"Add more protection to my card",action:swipePayment}]

    return (
        <View style={{ flex: 1, backgroundColor: AppStyles.body_bg_color_4 }}>
            <AppHeader headerText={t("cards.security")} leftIcon={{ icon: "Back", action: goBack }}
                       style={{ backgroundColor: AppStyles.primary_color_2 }} />
            <ScrollView>{/*{cardsDetails?*/}
            <View style={{borderTopWidth: 1, borderTopColor: AppStyles.base_color_7, padding: 15}}>
                    <Card onPress={()=>{}} style={{marginBottom:10,padding:10}}>
                        {securityList.map((att)=>{

                            return <View style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                // marginBottom: 20,
                                padding: 10,
                            }}><View style={{width:"80%"}}>
                                <Text size={6} type={'label'} style={{paddingBottom:10,}}>{att.label}</Text>
                                <Text size={2} type={'label'} style={{color:AppStyles.base_color_4,}}>{att.desc}</Text>
                            </View>
                                <Switcher value={true}
                                          upperFunction={att.desc}/>
                            </View>


                        })}

                    </Card>
                </View>
                {/*  :<ActivityIndicator/>}*/}
            </ScrollView>
        </View>
    );
};
