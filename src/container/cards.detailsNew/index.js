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
import {Cards_Management} from '../cards.management';
import {Cards_Actions} from '../cards.actions';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {SetVPanAction} from '../../redux/redux.actions/setCardsFlow';
import {ButtonAddToWallet} from '../../components/Button.AddToWallet';
import CardNew from '../../components/CardNew';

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
  const [eCom, setECom] = React.useState();
  const [priority, setPriority] = React.useState(null);

  React.useEffect(() => {
    // cardsDetails.cardDetailsList[0].cardDetails.cardAuthorizationParameters[0]
    //   .position;
    const unsubscribe = props.navigation.addListener('focus', () => {
      setCardsDetails(null);
      setPriority(null);
      setCardAuth(null);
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
        console.log(
          'response.body.cardDetailsList[0].LinkedAccountsList[0].Priority',
        );
        console.log(response.body.cardDetailsList[0].LinkedAccountsList);
        setPriority(
          response.body.cardDetailsList[0].LinkedAccountsList[0].Priority,
        );
        console.log('_______________CardAuth in ca');
        console.log(response.body.cardDetailsList[0].cardDetails);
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
        } else {
          setLocked('lock Card');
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

  const goBack = () => {
    props.navigation.goBack();
  };

  const addNewCard = () => {
    props.navigation.push(PrivateRoutes.CARDS.ADD_NEW);
  };
  const addToWallet = () => {
    try {
      const cardSuffix = props.route.params.cards[0].cardDetails.responseCardIdentifier.maskedPan.substring(
        props.route.params.cards[0].cardDetails.responseCardIdentifier.maskedPan
          .length - 4,
      );
      const name = props.route.params.cards[0].cardDetails.embossingName;
      Util.Functions.AddToAppleWallet(
        name,
        cardSuffix,
        true,
        async (result) => {
          const response = await API.API_Calls.General.addToApplePay({
            nonce: result.nonce,
            nonceSignature: result.nonceSignature,
            apexCertificates: result.certificates,
            vpan:
              cardsDetails.cardDetailsList[0].cardDetails.responseCardIdentifier
                .vPan,
          });
          console.log('RESULT: ', response);
        },
      );
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
      <AppHeader
        headerText={t('cards.cards')}
        leftIcon={{icon: 'Back', action: goBack}}
        // rightIcon={{icon: 'Plus', action: addNewCard}}
        style={{backgroundColor: AppStyles.primary_color_2}}
      />
      <ScrollView>
        {cardsDetails ? (
          <>
            <CardNew
              onPress={() => {}}
              cardNum={
                cardsDetails.cardDetailsList[0].cardDetails
                  .responseCardIdentifier.MaskedPan
              }
              expireyDate={
                cardsDetails.cardDetailsList[0].cardDetails.expiryDate
              }
              cardHolderName={
                cardsDetails.cardDetailsList[0].cardDetails.embossingName
              }
              securityCode={'888'}
              front={false}
              style={{alignSelf: 'center'}}
            />

            <View
              style={{
                borderTopWidth: 1,
                borderTopColor: AppStyles.base_color_7,
              }}>
              {/*{priority != null ? (*/}
              {/*  <Cards_Management*/}
              {/*    accountNumber={*/}
              {/*      cardsDetails.accountDetailsList[0].accountDetails*/}
              {/*        .accountNumber*/}
              {/*    }*/}
              {/*    vPan={*/}
              {/*      cardsDetails.cardDetailsList[0].cardDetails*/}
              {/*        .responseCardIdentifier.vPan*/}
              {/*    }*/}
              {/*    priority={priority}*/}
              {/*    setPriority={setPriority}*/}
              {/*  />*/}
              {/*) : null}*/}

              <ButtonAddToWallet
                onPress={addToWallet}
                size={Util.Functions.GetDeviceDimensions().width * 0.4}
              />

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
    </View>
  );
};
