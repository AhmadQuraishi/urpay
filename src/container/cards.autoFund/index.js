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
import Switcher from '../../components/inputFields/Switcher';


export const Card_AutoFund = (props: Props) => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const {t} = useTranslation();
    const [cardsDetails, setCardsDetails] = React.useState(props.route.params.cardDetails);
    const dispatch = useDispatch();
    const [switchList, setSwitch] = React.useState();
    React.useEffect(() => {
        console.log('props.priority');
        console.log(props.route.params.priority);
        setSwitch(props.route.params.priority);
    }, []);

    const changeAuto = async () => {
        let l;
        if (!switchList) {
            l = 1;
        } else {
            l = -1;
        }
        setSwitch(!switchList);
        try {

            const response = await API.API_Calls.Cards.cardFailoverManage({
                Vpan: props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,
                CustomerCode: reduxState.UserDetails.consumerId,
                AccountPriorityEntryList: [
                    {
                        AccountIdentifier: {
                            AccountNumber: props.route.params.cardDetails.accountDetailsList[0].accountDetails.accountNumber,
                            InstitutionCode: '0001',
                        },
                        Priority: l,
                    },
                ],
            });
            if (response.withError === true) {
                console.log('API FAIL OVER DIDNT WORK');
                setSwitch(!switchList);
                props.route.params.setPriority(l);
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                dispatch(SetToast('Auto funding has been changed successfully', 'success'));
                props.route.params.setPriority(l);
                console.log('API FAIL OVER WORKED');
            }
        } catch (e) {
            console.log('API CALL ERROR');
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            reject();
            setSubmitting(false);
            return;
        }


    };


    const goBack = () => {
        props.navigation.goBack();
    };


    return (
        <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
            <AppHeader headerText={t('cards.autoFund')} leftIcon={{icon: 'Back', action: goBack}}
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
                          }}>{t('cards.autoFundTitle')}</Text>
                    <Text size={4} weight={'regular'}
                          style={{
                              textAlign: 'center',
                          }}>{t('cards.messages.10')}</Text>
                </View>
                <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 10,
                    padding: 10,
                }}>
                    <Text size={6} type={'label'}>{t('cards.enablingAutoFunding')}</Text>
                    <Switcher value={switchList}
                              upperFunction={changeAuto}/>
                </View>
                {/*<Button label={i18n.t("cards.cancelCard")} action={cancel}*/}
                {/*        shape={"round"}*/}
                {/*        type={"primary"}*/}
                {/*        style={{ width: "50%", marginTop: 20, alignSelf: "center" }}*/}
                {/*/>*/}
            </View>
        </View>
    );
};
