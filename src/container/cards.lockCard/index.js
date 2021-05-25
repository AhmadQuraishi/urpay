// @flow
import * as React from 'react';
import {Animated, View, Text} from 'react-native';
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


export const Lock_Card = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const {t} = useTranslation();
    const [cardsDetails, setCardsDetails] = React.useState(props.route.params.cardDetails);
    const [statusCode, setStatusCode] = React.useState(Util.Constants.CARDS_STATUS.find(o => o.label === 'Temporary Block'));
    const dispatch = useDispatch();
    const [date, setDate] = React.useState();

    React.useEffect(() => {
        console.log('______________UNLOCK CARD__________');
        let s = formatDate(props.route.params.cardDetails.cardDetailsList[0].cardDetails.expiryDate);
        console.log('______________UNLOCK CARD__________');
        setDate(s);
    }, []);


    const formatDate = (date) => {
        var d = new Date(date),
            month = '' + (d.getMonth() + 1),
            day = '' + d.getDate(),
            year = d.getFullYear();

        if (month.length < 2) {
            month = '0' + month;
        }
        if (day.length < 2) {
            day = '0' + day;
        }
        let l = [year, month, day].join('-');
        console.log('______________UNLOCK CARD__________');
        console.log(l);
        console.log('______________UNLOCK CARD__________');
        return l;
    };
    const cancel = () => {
        callAPI();
    };
    const callAPI = async () => {
        try {
            const response = await API.API_Calls.Cards.creditCardStatusUpdateInquiry({
                CardIdentifier: {
                    Vpan: props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,
                    SequenceNumber: 0,
                    ExpiryDate: date,
                },
                NewStatus: statusCode.value,
                ForceUpdate: true,
                User: 'string',
                Description: 'string',
                RequestSource: 0,
                UpdateAllCards: true,

            });

            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
                console.log('WE REACHED AFTER TH API OF LOCK BUT WITH AN ERROR');
                return;
            } else {
                dispatch(SetToast('Your card has been successfully locked ', 'success'));
                props.navigation.reset({index: 0, routes: [{name: PrivateRoutes.CARDS.CARDS_LIST}]});
            }
        } catch (e) {
            console.log('first catch');
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            return;
        }
        // props.navigation.push(PrivateRoutes.CARDS.CANCEL_CARD_PASSCODE, {
        //   vPan: props.route.params.vPan,
        //   cardDetails: props.route.params.cardDetails,
        // });


    };


    const goBack = () => {
        props.navigation.goBack();
        // props.navigation.reset({index: 0, routes: [{name: PrivateRoutes.CARDS.CARDS_LIST}]});
    };
    return (
        <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
            <AppHeader headerText={t('cards.lockCardTitle')} leftIcon={{icon: 'Back', action: goBack}}
                       style={{backgroundColor: AppStyles.primary_color_2}}/>
            <View>
                <View style={{paddingVertical: 20}}>
                    <Text size={6} weight={'bold'}
                          style={{
                              color: AppStyles.base_color_5,
                              marginLeft: 20,
                              padding: 15,
                          }}>{t('cards.selectedCard')}</Text>
                    <View>
                        <Cards_CreditCard2 type={'VISA'}
                                           cardNum={props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan}
                                           userName={props.route.params.cardDetails.cardDetailsList[0].cardDetails.fullName}
                                           maskPan={props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.maskedPan}
                                           style={style.cards} key={0}
                            // onDetailsPress={callAPI}
                        />
                        {console.log('Heres whats in the cardsdetails')}
                        {console.log(props.route.params.cardDetails.cardDetailsList[0].cardProduct)}
                        <Cards_Pockets cardInfo={props.route.params.cardDetails}
                                       cardStatus={props.route.params.cardDetails.cardDetailsList[0].cardDetails.cardStatus}
                                       cardProdact={props.route.params.cardDetails.cardDetailsList[0].cardProduct.productCode}
                                       cardType={props.route.params.cardDetails.cardDetailsList[0].cardDetails.userData}
                                       accountDetailsList={props.route.params.cardDetails.accountDetailsList}/>

                    </View>
                </View>
            </View>
            <View style={{borderTopWidth: 1, borderTopColor: AppStyles.base_color_7, padding: 15}}>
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
                          }}>{t('cards.messages.7')}</Text>
                    <Text size={4} weight={'regular'}
                          style={{
                              textAlign: 'center',
                          }}>{t('cards.messages.8')}</Text>
                </View>
                {/*<View style={{*/}
                {/*  flexDirection: 'row',*/}
                {/*  justifyContent: 'space-between',*/}
                {/*  alignItems: 'center',*/}
                {/*  marginBottom: 10,*/}
                {/*  padding: 10*/}
                {/*}}>*/}
                {/*  <Text size={6} type={'label'}>Reason for cancellation</Text>*/}

                {/*</View>*/}
                {/*{*/}
                {/*  switchList.limit &&*/}
                {/*  <Form initialValues={{}} onSubmit={()=>consloe.log('')}>*/}
                {/*    {({handleSubmit, isSubmitting}) => (*/}
                {/*      <FormBody handleKeyboard={false} backgroundColor={'transparent'}>*/}
                {/*        <Field name={'spendingLimit'} component={InputField} label={'Monthly spending limit'}*/}
                {/*               placeholder={'Please enter amount'} style={{marginBottom: 10, flex: 1}}/>*/}
                {/*        <Button label={'Confirm'} action={handleSubmit} style={'primary'}/>*/}
                {/*      </FormBody>*/}
                {/*    )*/}
                {/*    }*/}
                {/*  </Form>*/}
                {/*}*/}
                {console.log(props.route.params.cardDetails)}
                <Button label={i18n.t('cards.lock')} action={cancel}
                        shape={'round'}
                        type={'primary'}
                        style={{marginTop: 20, alignSelf: 'center', width: '100%'}}
                />
            </View>
        </View>
    );
};
