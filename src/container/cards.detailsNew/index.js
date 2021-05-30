// @flow
import * as React from 'react';
import {ScrollView, View} from 'react-native';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import {Cards_Management} from '../cards.management';
import {Cards_Actions} from '../cards.actions';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {SetVPanAction} from '../../redux/redux.actions/setCardsFlow';
import {ButtonAddToWallet} from '../../components/Button.AddToWallet';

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

  React.useEffect(() => {
    getCardDetails();
  }, []);

  const getCardDetails = async () => {
    try {
      const response = await API.API_Calls.Cards.getCardsDetails({
        cardId:
          props.route.params.cards[0].cardDetails.responseCardIdentifier.vPan,
        customerCode: reduxState.UserDetails.consumerId,
      });
      if (response.withError !== true) {
        setCardsDetails(response.body);
        console.log('_______________________________');
        console.log(
          'whats in card details list?',
          response.body.cardDetailsList[0].cardDetails,
        );
        console.log('_______________________________');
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
        dispatch(SetIsTabsShowing(false));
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

  const addToWallet = () => {
    try {
      const cardSuffix = props.route.params.cards[0].cardDetails.responseCardIdentifier.maskedPan.substring(
        props.route.params.cards[0].cardDetails.responseCardIdentifier.maskedPan
          .length - 4,
      );
      const name = props.route.params.cards[0].cardDetails.embossingName;
      Util.Functions.AddToAppleWallet(name, cardSuffix, async (result) => {
        const response = await API.API_Calls.General.addToApplePay({
          nonce: result.nonce,
          nonceSignature: result.nonceSignature,
          apexCertificates: result.certificates,
          vpan:
            cardsDetails.cardDetailsList[0].cardDetails.responseCardIdentifier
              .vPan,
        });
        console.log('RESULT: ', response);
      });
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
      <AppHeader
        headerText={t('cards.cards')}
        leftIcon={{icon: 'Back', action: goBack}}
        // rightIcon={{ icon: "Plus", action: addNewCard }}
        style={{backgroundColor: AppStyles.primary_color_2}}
      />
      <ScrollView>
        {cardsDetails ? (
          <View
            style={{borderTopWidth: 1, borderTopColor: AppStyles.base_color_7}}>
            {cardsDetails.accountDetailsList.length > 0 && (
              <Cards_Management
                accountNumber={
                  cardsDetails.accountDetailsList[0].accountDetails
                    .accountNumber
                }
                vPan={
                  cardsDetails.cardDetailsList[0].cardDetails
                    .responseCardIdentifier.vPan
                }
                priority={props.route.params.priority}
              />
            )}
            <ButtonAddToWallet
              onPress={addToWallet}
              size={Util.Functions.GetDeviceDimensions().width * 0.4}
            />
            <Cards_Actions
              vPan={
                cardsDetails.cardDetailsList[0].cardDetails
                  .responseCardIdentifier.vPan
              }
              cardDetails={cardsDetails}
              navigation={props.navigation}
              locked={locked}
              disabled={disabled}
            />
          </View>
        ) : (
          <ActivityIndicator />
        )}
      </ScrollView>
    </View>
  );
};
