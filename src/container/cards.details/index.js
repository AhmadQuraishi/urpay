// @flow
import * as React from 'react';
import {Text, StyleSheet, View, ScrollView, Animated, TouchableOpacity, Dimensions, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';
import style from './style';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../App.style';
import {AddCardButton} from '../../components/AddCardButton';
import Card from '../../components/Card';
import Icon from '../../components/Icons';
import {CardDetailsContext} from '../cards';
import {SliderModal_Expandable} from '../../components/SliderModal.Expandable';
import PageContainer from '../../components/PageContainer';
import {PrivateRoutes} from '../../routes/RoutesList';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';

type Props = {
    vPan: string,
    cardDetails: {},
    top: string,
    priority: string,
    setPriority: ()=>void
};

export const Cards_Details = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    const cardDetailsContext = React.useContext(CardDetailsContext);
    const [data, setData] = React.useState(null);
    const reduxState: ReducerTypes = useSelector(state => state);
    const [disabled, setDisabled] = React.useState(false);
    const [lockUCard, setLockUCard] = React.useState('');
    const [action, setAction] = React.useState([]);
    //const [label, setLabel] = React.useState();
    const [classic, setClassic] = React.useState(false);


    React.useEffect(() => {
        if (props.cardDetails.cardDetailsList[0].cardDetails.cardStatus === '51') {
            setLockUCard('unlockCard');
            setDisabled(false);
        } else if (props.cardDetails.cardDetailsList[0].cardDetails.cardStatus === '00'||props.cardDetails.cardDetailsList[0].cardDetails.cardStatus ==='50') {
            setLockUCard('lockCard');
            setDisabled(false);
        } else {
            setDisabled(true);
        }
        if (props.cardDetails.cardDetailsList[0].cardProduct.productCode === '0002') {
            setClassic(true);
        }

        actionSetting();
        // if (lockUCard === "lockCard") {
        //     setLabel({
        //         label: t(`cards.lockCard`),
        //         icon: "LockCard",
        //         action: lockCard,
        //     });
        //
        // } else {
        //     setLabel({
        //         label: t(`cards.unlockCard`),
        //         icon: "LockCard",
        //         action: lockCard,
        //     });
        // }
    }, []);

    const changePin = () => {
        //dispatch(SetComingSoon(true));
        //return;
        props.navigation.push(PrivateRoutes.CARDS.CHANGE_PIN_OTP, {
            vPan: props.vPan,
        });

    };
    const lockCard = () => {
        if (props.cardDetails.cardDetailsList[0].cardDetails.cardStatus === '51') {
            props.navigation.push(PrivateRoutes.CARDS.UNLOCK_CARD, {
                vPan: props.vPan,
                cardDetails: props.cardDetails,
            });
        } else {
            props.navigation.push(PrivateRoutes.CARDS.LOCK_CARD, {
                vPan: props.vPan,
                cardDetails: props.cardDetails,
            });
        }

    };
    const cancelCard = () => {


        props.navigation.push(PrivateRoutes.CARDS.CANCEL_CARD, {
            vPan: props.vPan,
            cardDetails: props.cardDetails,
        });
    };
    const autoFund = () => {
        let priorityVal;
        console.log('props.priority');
        console.log(props.priority);
        priorityVal = props.priority > 0;

        if (classic) {
            return;
        }
        props.navigation.push(PrivateRoutes.CARDS.CARD_AUTOFUND, {
            vPan: props.vPan,
            cardDetails: props.cardDetails,
            priority: priorityVal,
            setPriority: props.setPriority,
        });
    };


    const replacementRequest = () => {
        dispatch(SetComingSoon(true));
        return;
        // console.log('_________________________RUBA IS THE ');
        // props.navigation.push(PrivateRoutes.CARDS.REPLACEMENT_CARD, {
        //     vPan: props.vPan,
        //     cardDetails: props.cardDetails,
        // });
    };
    const dispute = () => {
        dispatch(SetComingSoon(true));
        return;
        // console.log(props.cardDetails);

        // props.navigation.push(PrivateRoutes.CARDS.CARD_DISPUTE_LIST, {
        //     vPan: props.vPan,
        //     cardDetails: props.cardDetails,
        // });
    };
    const paymentControl = () => {
        // dispatch(SetComingSoon(true));
        // return;
        console.log(props.cardDetails);
        props.navigation.push(PrivateRoutes.CARDS.PAYMENT_CONTROL, {
            vPan: props.vPan,
            cardDetails: props.cardDetails,
        });
    };
    let element;
    if (classic) {
        element = [
            {
                title: t('Request a replacment'),
                summary: t('is your card lost or stolens'),
                action: replacementRequest,
            },
            {
                title: t('Disputes'),
                summary: t('Manage and track your claims'),
                action: dispute,
            }];

    } else {

        element = [
            {
                title: t('Automatic Funding'),
                summary: t('Auto withdrawel settings for insufficient funds'),
                action: autoFund,
            }
            , {
                title: t('Request a replacment'),
                summary: t('is your card lost or stolens'),
                action: replacementRequest,
            },
            {
                title: t('Disputes'),
                summary: t('Manage and track your claims'),
                action: dispute,
            }];


    }

    const actions = [
        {
            label: t(`cards.${lockUCard}`),
            icon: 'LockCard',
            action: lockCard,
        }, {
            label: t('general.changePin'),
            icon: 'ChangePin',
            action: changePin,
        }, {
            label: t('general.cancelCard'),
            icon: 'CancelCard',
            action: cancelCard,
        }];

    const actionsList = [{
        label: t('general.security'),
        elements: [
            {
                title: t('general.paymentControl'),
                summary: t('general.personalizeLimits'),
                action: paymentControl,
            }],
    }, {
        label: t("general.managment"), elements: element,
    }];
    const actionsList2 = [{
        label: t('general.security'),
        elements: [
            {
                title: t('general.paymentControl'),
                summary: t('general.personalizeLimits'),
                action: paymentControl,
            }],
    }, {
        label: t('general.managment'), elements: [
            {
                title: t('Request a replacment'),
                summary: t('is your card lost or stolens'),
                action: replacementRequest,
            },
            {
                title: t('Disputes'),
                summary: t('Manage and track your claims'),
                action: dispute,
            }],
    }];
    const actionSetting = () => {

        if (props.cardType === '0002') {
            setAction(actionsList2);
        } else {
            setAction(actionsList);
        }
    };


    const goBack = () => {

    };
    return (
        <PageContainer withScroll={false} withPadding={false}
                       style={{
                           marginTop: Platform.OS === 'ios' ? props.top : -650,
                           backgroundColor: 'transparent',
                           zIndex: 135,
                       }}>
            {/*<ScrollView style={style.scrollView} contentContainerStyle={{ paddingBottom:0 }}>*/}
            <View style={style.appleButton}>
                <View style={style.addApple}><Text style={style.appleText}>{'APPLE WALLET'}</Text></View>
            </View>
            {/*{console.log("props.cardsList______________")}*/}
            {/*{console.log(props.cardDetails.accountDetailsList[0])}*/}
            <View style={style.actionsContainer}>
                {
                    actions.map((action, index) => (
                            <TouchableOpacity disabled={disabled} key={index} onPress={action.action}
                                              style={style.actionContainer}>
                                <Icon name={action.icon} width={18} height={18}
                                      fill={AppStyles.base_color_2}/>
                                <Text
                                    style={{color: AppStyles.base_color_2, marginTop: 2, fontSize: 12}}>
                                    {action.label}
                                </Text>
                            </TouchableOpacity>
                        ),
                    )
                }
            </View>


            <Card style={style.functionPlaceContainer}>
                {/*<ScrollView style={style.scrollView} contentContainerStyle={{ height: 300 }}>*/}
                {action.map(elm => (
                    <View style={style.functionListContainer}>
                        <Text
                            style={{
                                color: AppStyles.base_color_6,
                                marginTop: 2,
                                marginHorizontal: 10,
                                fontSize: 12,
                                fontWeight: '600',
                            }}>
                            {elm.label}
                        </Text>
                        {
                            elm.elements.map(elements => (
                                <View style={style.functionsLine}>
                                    <TouchableOpacity disabled={disabled}
                                                      onPress={elements.action} style={style.cardFunctionList}>
                                        <View>
                                            <Text style={{
                                                color: AppStyles.base_color_1,
                                                marginTop: 2,
                                                fontSize: 15,
                                                fontWeight: '700',
                                            }}>{elements.title}
                                            </Text>
                                            <Text weight={'900'} size={1}
                                                  style={{
                                                      color: AppStyles.base_color_1,
                                                      marginTop: 4,
                                                      fontSize: 13,
                                                  }}>
                                                {elements.summary}
                                            </Text>
                                        </View>

                                        <Icon name={'RightArrow'} width={10} height={10}
                                              fill={AppStyles.base_color_2}/>

                                    </TouchableOpacity>
                                    <View style={style.functionItemBorder}/>
                                </View>
                            ))
                        }

                        {/*<TouchableOpacity  onPress={changePin.action}*/}
                        {/*style={style.actionContainer}>*/}
                        {/*<Icon name={changePin.icon} width={20} height={20}*/}
                        {/*fill={AppStyles.base_color_2}/>*/}

                        {/*  */}
                        {/*  <Text weight={'regular'} size={5}*/}
                        {/*        style={{*/}
                        {/*          color: AppStyles.base_color_3,*/}
                        {/*          marginTop: 2,*/}
                        {/*        }}>{elm.title}</Text>*/}
                        {/*  <Text weight={'regular'} size={5}*/}
                        {/*        style={{*/}
                        {/*          color: AppStyles.base_color_1,*/}
                        {/*          marginTop: 2,*/}
                        {/*        }}>{elm.summary}</Text>*/}
                        {/*  <View style={style.hrLine}>*/}

                        {/*  </View>*/}
                        {/*</TouchableOpacity>*/}
                    </View>

                ))}
                {/*</ScrollView>*/}
                {/*</ScrollView>*/}
            </Card>
            {/*</ScrollView>*/}
        </PageContainer>


    );
};



