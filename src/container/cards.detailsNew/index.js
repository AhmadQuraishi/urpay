// @flow
import * as React from 'react';
import {Animated, View, ScrollView, TouchableOpacity} from 'react-native';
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
import {Cards_Management} from '../cards.management';
import {Cards_Actions} from '../cards.actions';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {SetVPanAction} from '../../redux/redux.actions/setCardsFlow';
import CardNew from '../../components/CardNew';
import {CardsSlider} from '../../components/Cards.Slider';
import {Section_Container} from '../../components/Section.Container';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {Cards_Info} from '../cards.info';
import Card from '../../components/Card';
import {CircleIconView} from '../../components/CircleIconView';
import {useNavigation} from '@react-navigation/core';

type Props = {
  vPan: string,
};

export const Card_Details = (props: Props) => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const {t} = useTranslation();
  const [cardsDetails, setCardsDetails] = React.useState();
  const [statusCode, setStatusCode] = React.useState(
    Util.Constants.CARDS_STATUS.find((o) => o.label === 'Temporary Block'),
  );
  const dispatch = useDispatch();
  const {navigate} = props.navigation;
  const [locked, setLocked] = React.useState();
  const [disabled, setDisabled] = React.useState();
  const [cardAuth, setCardAuth] = React.useState(null);
  const [close, setClose] = React.useState(true);
  const [priority, setPriority] = React.useState(null);
  const [cardPinSet, setCardPinSet] = React.useState(null);
  const modalRef2 = React.useRef();
  const modalRef3 = React.useRef();
  const [showCardDetails, setShowCardDetails] = React.useState(false);

  React.useEffect(() => {
    // cardsDetails.cardDetailsList[0].cardDetails.cardAuthorizationParameters[0]
    //   .position;
    dispatch(SetIsTabsShowing(false));
    const unsubscribe = props.navigation.addListener('focus', () => {
      setCardsDetails(null);
      setPriority(null);
      setCardAuth(null);
      setCardPinSet(null);
      setDisabled(null);
      setLocked(null);
      getCardDetails();
    });

    getCardDetails();
    return unsubscribe;
  }, [props.navigation]);

  const getCardDetails = async () => {
    try {
      const response = await API.API_Calls.Cards.getCardsDetails({
        cardId:
          props.route.params.cards[0].cardDetails.responseCardIdentifier.vPan,
        customerCode: reduxState.UserDetails.consumerId,
      });
      if (response.withError !== true) {
        setCardsDetails(response.body);
        console.log(response.body.cardDetailsList[0]);
        setPriority(
          response.body.cardDetailsList[0].LinkedAccountsList[0].Priority,
        );
        console.log(response.body.cardDetailsList[0].cardDetails.PinStatus);
        if (response.body.cardDetailsList[0].cardDetails.PinStatus === '40') {
          setCardPinSet(false);
        } else {
          setCardPinSet(true);
        }
        setCardAuth(
          response.body.cardDetailsList[0].cardDetails
            .cardAuthorizationParameters,
        );

        dispatch(
          SetVPanAction(
            response.body.cardDetailsList[0].cardDetails.responseCardIdentifier
              .vPan,
          ),
        );

        // let renewDate = await dateDetails(response.body.cardDetailsList[0].cardDetails.expiryDate)
        if (response.body.cardDetailsList[0].cardDetails.cardStatus === '51') {
          setLocked('Unlock Card');
          setDisabled(false);
        } else if (
          response.body.cardDetailsList[0].cardDetails.cardStatus === '00'
        ) {
          setLocked('Lock Card');
          setDisabled(false);
        } else if (
          response.body.cardDetailsList[0].cardDetails.cardStatus === '06'
        ) {
          setClose(false);
          setLocked('Lock Card');
          setDisabled(true);
        } else {
          setLocked('Lock Card');
          setDisabled(true);
        }
        //dispatch(SetIsTabsShowing(false));
      } else {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  const lockCard = () => {
    console.log(cardsDetails.cardDetailsList[0].cardDetails.cardStatus);
    console.log('cardsDetails.cardDetailsList[0].cardDetails.cardStatus');
    if (cardsDetails.cardDetailsList[0].cardDetails.cardStatus === '51') {
      props.navigation.push(PrivateRoutes.CARDS.UNLOCK_CARD, {
        vPan:
          cardsDetails.cardDetailsList[0].cardDetails.responseCardIdentifier
            .vPan,
        cardDetails: cardsDetails,
      });
    } else {
      props.navigation.push(PrivateRoutes.CARDS.LOCK_CARD, {
        vPan:
          cardsDetails.cardDetailsList[0].cardDetails.responseCardIdentifier
            .vPan,
        cardDetails: cardsDetails,
      });
    }
  };
  const viewInfo = () => {
    setShowCardDetails(true);
  };
  const goBack = () => {
    dispatch(SetIsTabsShowing(true));

    props.navigation.goBack();
  };

  const addNewCard = () => {
    props.navigation.push(PrivateRoutes.CARDS.ADD_NEW);
  };

  const _card = () => {
    return (
      <CardNew
        onPress={() => {}}
        cardNum={
          cardsDetails.cardDetailsList[0].cardDetails.responseCardIdentifier
            .MaskedPan
        }
        expireyDate={cardsDetails.cardDetailsList[0].cardDetails.expiryDate}
        cardHolderName={
          cardsDetails.cardDetailsList[0].cardDetails.embossingName
        }
        securityCode={'888'}
        front={true}
        style={{alignSelf: 'center'}}
      />
    );
  };
  const closeCardDetails = () => {
    setShowCardDetails(!showCardDetails);
  };
  const cancelCard = () => {
    props.navigation.push(PrivateRoutes.CARDS.CANCEL_CARD, {
      vPan:
        cardsDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,
      cardDetails: cardsDetails,
    });
  };
  const cardsList = [
    {
      id: 1,
      component: _card,
    },
  ];
  const actionList = [
    // {
    //   title: 'Send Money',
    //   icon: 'ArrowUpOverLine',
    //   action: () => {},
    // },
    {
      title: locked,
      icon: 'Details',
      action: close ? lockCard : () => {},
    },
    {
      title: 'See Card Number',
      icon: 'Card',
      action: close ? viewInfo : () => {},
    },
    {
      title: 'Cancel card',
      icon: 'DeleteCan',
      action: close ? cancelCard : () => {},
    },
  ];
  const setCardPinPage = () => {
    props.navigation.push(PrivateRoutes.CARDS.CARD_SET_PIN, {
      vPan:
        cardsDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan,
      cardDetails: cardsDetails,
    });
  };
  const _cardContent = ({index}): * => {
    //this is for main account
    return (
      <View style={style.cardContent}>
        <View style={{flexDirection: 'row', justifyContent: 'center'}}>
          {actionList.map((elm) => (
            <View
              style={{
                margin: 10,
                flex: 1,
                height: 100,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <TouchableOpacity
                style={{
                  borderRadius: 10,
                  backgroundColor: 'white',
                  shadowColor: '#000000',
                  shadowOpacity: 0.09,
                  shadowRadius: 2,
                  shadowOffset: {
                    height: 1,
                    width: 1,
                  },
                  width: 60,
                  height: 60,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={elm.action}>
                <Icon
                  name={elm.icon}
                  width={20}
                  height={20}
                  fill={AppStyles.primary_color_3}
                />
              </TouchableOpacity>
              <Text
                size={3}
                weight={'bold'}
                style={{
                  marginTop: 20,
                  flexWrap: 'wrap',
                  textAlign: 'center',
                }}>
                {elm.title}
              </Text>
            </View>
          ))}
        </View>
      </View>
    );
  };
  const contentList = [_cardContent];

  return (
    <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
      <AppHeader
        headerText={t('cards.cards')}
        leftIcon={{icon: 'Back', action: goBack}}
        style={{backgroundColor: AppStyles.primary_color_2}}
      />
      <ScrollView>
        {cardsDetails ? (
          <>
            <CardsSlider
              style={{marginTop: 40}}
              cardHeight={215}
              initialCardSelectionIndex={0}
              cardsList={cardsList}
              contentList={contentList}
              onCardChange={() => {}}
            />
            {cardPinSet ? null : (
              <View style={{margin: 10}}>
                <Card
                  // onPress={() => {props.navigation.push(PrivateRoutes.CARDS.)}}
                  onPress={setCardPinPage}
                  style={{
                    marginHorizontal: 30,
                    // padding: 10,
                    alignSelf: 'center',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <View>
                    <CircleIconView
                      style={{marginBottom: 10}}
                      icon={{name: '../../assets/img/91-No-cards.png'}}
                      type={'img'}
                      size={30}
                    />
                    <Text size={1}>
                      {cardsDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.maskedPan.slice(
                        2,
                      )}
                    </Text>
                  </View>
                  <View>
                    <Text
                      size={6}
                      type={'label'}
                      style={{color: AppStyles.supporting_color_4}}>
                      {t('cards.setPinCode')}
                    </Text>
                    <Text
                      size={6}
                      type={'label'}
                      style={{color: AppStyles.supporting_color_4}}>
                      {t('cards.setCardPin')}
                    </Text>
                  </View>
                  <Icon
                    name={'RightArrow'}
                    width={20}
                    height={20}
                    fill={AppStyles.primary_color_3}
                  />
                </Card>
              </View>
            )}

            <View style={{}}>
              {cardsDetails && cardAuth ? (
                <Cards_Actions
                  vPan={
                    cardsDetails.cardDetailsList[0].cardDetails
                      .responseCardIdentifier.vPan
                  }
                  cardDetails={cardsDetails}
                  cardAuth={cardAuth}
                  //     .cardAuthorizationParameter}
                  // atm={
                  //   cardsDetails.cardDetailsList[0].cardDetails
                  //     .cardAuthorizationParameters[0]?.position === '1'
                  //     ? cardsDetails.cardDetailsList[0].cardDetails
                  //         .cardAuthorizationParameters[0].value
                  //     : cardsDetails.cardDetailsList[0].cardDetails
                  //         .cardAuthorizationParameters[0].value
                  // }
                  // eComm={
                  //   cardsDetails.cardDetailsList[0].cardDetails
                  //     .cardAuthorizationParameters[1]?.position === '3'
                  //     ? cardsDetails.cardDetailsList[0].cardDetails
                  //         .cardAuthorizationParameters[1].value
                  //     : cardsDetails.cardDetailsList[0].cardDetails
                  //         .cardAuthorizationParameters[0].value
                  // }
                  navigation={props.navigation}
                  locked={locked}
                  disabled={disabled}
                />
              ) : null}
              {/*{cardsDetails ? (*/}
              {/*  <CardNew*/}
              {/*    onPress={() => {}}*/}
              {/*    cardNum={*/}
              {/*      cardsDetails.cardDetailsList[0].cardDetails*/}
              {/*        .responseCardIdentifier.vPan*/}
              {/*    }*/}
              {/*    expireyDate={*/}
              {/*      cardsDetails.cardDetailsList[0].cardDetails.expiryDate*/}
              {/*    }*/}
              {/*    cardHolderName={*/}
              {/*      cardsDetails.cardDetailsList[0].cardDetails.embossingName*/}
              {/*    }*/}
              {/*    securityCode={'888'}*/}
              {/*  />*/}
              {/*) : null}*/}
            </View>
          </>
        ) : (
          <ActivityIndicator />
        )}
      </ScrollView>
      {showCardDetails && cardsDetails.cardDetailsList[0].cardDetails ? (
        <Cards_Info
          close={closeCardDetails}
          cardInfo={{
            cardName: cardsDetails.cardDetailsList[0].cardDetails.embossingName,
            cardNumber:
              cardsDetails.cardDetailsList[0].cardDetails.responseCardIdentifier
                .vPan,
            expirationDate:
              cardsDetails.cardDetailsList[0].cardDetails.expiryDate,
          }}
          modalRef={modalRef3}
          modalRef2={modalRef2}
          onStateChange={closeCardDetails}
        />
      ) : null}
    </View>
  );
};
