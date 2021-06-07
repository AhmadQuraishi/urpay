// @flow
import * as React from 'react';
import {TouchableOpacity, View, ScrollView} from 'react-native';
import style from './style';
import Text from '../Text';
import {AppStyles} from '../../App.style';
import Icon from '../Icons';
import API from '../../api';
import {useDispatch, useSelector} from 'react-redux';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import {
  LOGIN_STATUS,
  SetLoginStatus,
} from '../../redux/redux.actions/setLoginStatus';
import {ActivityIndicator} from '../ActivityIndicator';

type Props = {
  goBack: () => void,
  addCard: () => void,
  savedCards: any,
  removeCard: () => void,
  onSelectCard: () => void,
};
export const TopupProcess_SelectCard = (props: Props) => {
  const [cards, setCards] = React.useState([]);
  const [showAdditionalInfo, setShowAdditionalInfo] = React.useState({
    show: false,
    cardNumber: null,
  });
  const [loading, setLoading] = React.useState(false);

  const dispatch = useDispatch();
  const reduxState: ReducerTypes = useSelector((state) => state);
  React.useEffect(() => {
    getList();
  }, []);

  const cardRemoveAlert = (card) => {
    console.log('here is your card ', card);
    Util.Functions.Alert(
      'Remove card',
      ` Are you sure yuo want to remove ${card.cardAlias} ?`,
      '0',
      'Yes',
      'Cancel',
      (id, isSuccess) => {
        if (isSuccess === true) {
          props.removeCard(card.savedCardId);
        }
      },
    );
  };

  const getList = async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.Payments.getConsumerSavedCard({
        consumerPartyId: reduxState.UserDetails.consumerId,
      });
      if (response.withError === true) {
        setLoading(true);
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger'),
        );
      }

      setLoading(false);
      console.log('here is the response', response.body);
      setCards(response.body);
    } catch (e) {
      setLoading(false);
      return dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };
  const chooseCard = (card) => {
    props.onSelectSavedCard({
      savedCardInfo: {
        maskedCardNumber: card.maskedCardNumber,
        cardAlias: card.cardAlias,
        cardId: card.savedCardId,
        cvv2: '',
      },
      saveCardFlag: 'Y',
      isSavedCard: true,
    });
  };

  return (
    <View
      style={[style.padding, {justifyContent: 'space-between', height: '78%'}]}>
      <View style={style.row}>
        <TouchableOpacity
          style={{flexDirection: 'row', alignItems: 'center'}}
          onPress={props.goBack}>
          <Icon
            name={'Back'}
            width={10}
            height={10}
            fill={AppStyles.base_color_4}
          />
          <Text
            size={3}
            weight={'regular'}
            style={{marginLeft: 5, color: AppStyles.base_color_4}}>
            Back
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={style.closeIconContainer}
          onPress={props.addCard}>
          <Icon
            name={'Plus'}
            width={15}
            height={15}
            fill={AppStyles.primary_color_2}
          />
        </TouchableOpacity>
      </View>

      <ScrollView>
        {props.savedCards.map((element, index) => (
          <TouchableOpacity
            onPress={() => chooseCard(element)}
            onLongPress={() => cardRemoveAlert(element)}>
            <View style={style.row}>
              <View>
                <Text
                  size={5}
                  weight={'regular'}
                  style={{color: AppStyles.base_color_1, marginBottom: 5}}>
                  {element.cardAlias}
                </Text>
                <Text
                  size={3}
                  weight={'light'}
                  style={{color: AppStyles.base_color_5}}>
                  {element.maskedCardNumber}
                </Text>
              </View>

              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Icon
                  name={'Visa'}
                  width={30}
                  height={30}
                  fill={'black'}
                  style={{marginRight: 5}}
                />
                <Icon
                  name={'RightArrow'}
                  width={15}
                  height={15}
                  fill={'black'}
                />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};
