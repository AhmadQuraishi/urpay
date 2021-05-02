// @flow
import * as React from 'react';
import {Animated, View, Text, ScrollView} from 'react-native';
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


type Props = {
    vPan:string,



};

export const Card_Details = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const {t} = useTranslation();
    const [cardsDetails, setCardsDetails] = React.useState();
    const [statusCode, setStatusCode] = React.useState(Util.Constants.CARDS_STATUS.find(o => o.label === "Temporary Block"));
    const dispatch = useDispatch();
    const { navigate } = props.navigation;

    React.useEffect(() => {
        getCardDetails()

    }, []);



    const getCardDetails = async () => {


        try {
            const response = await API.API_Calls.Cards.getCardsDetails({
                cardId: props.route.params.vPan,
                customerCode: reduxState.UserDetails.consumerId,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                setCardsDetails(response.body);

                // let renewDate = await dateDetails(response.body.cardDetailsList[0].cardDetails.expiryDate)

                dispatch(SetIsTabsShowing(false));
            }
        } catch (e) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        }
    };

    const goBack = () => {
        props.navigation.goBack();
    };



    return (
        <View style={{ flex: 1, backgroundColor: AppStyles.body_bg_color_4 }}>
            <AppHeader headerText={t("cards.cards")} leftIcon={{ icon: "Back", action: goBack }}
                       style={{ backgroundColor: AppStyles.primary_color_2 }} />
                       <ScrollView>
            {cardsDetails?<View style={{borderTopWidth: 1, borderTopColor: AppStyles.base_color_7, padding: 15}}>

                <Cards_Management accountNumber={cardsDetails.accountDetailsList[0].accountDetails.accountNumber}
                                  vPan={cardsDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan}
                                  priority={props.route.params.priority}
               />

                <Cards_Actions vPan={cardsDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan}
                               cardDetails={cardsDetails}
                               navigation={props.navigation}/>
            </View>:<ActivityIndicator/>}
                       </ScrollView>
        </View>
    );
};
