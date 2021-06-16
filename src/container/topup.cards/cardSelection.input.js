// @flow
import * as React from 'react';
import {Platform, TouchableOpacity, View} from 'react-native';
import style from './cardSelection.input.style';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import {Util} from '../../util';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import type {Topup_CardsContextType} from './index.type';
import {Topup_CardsContext} from './index';
import InputField from '../../components/inputFields/TextInputField';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import API from '../../api';
import Button from '../../components/Button';
import Card from '../../components/Card';
import type {TopupOptionsContextType} from '../topup.options/index.type';
import {TopupOptionsContext} from '../topup.options';
import {Button_Icon} from '../../components/Button.Icon';
import FormBody from '../../components/FormBody';

type Props = {};
export const _CardSelectionInput = (props: Props): * => {
  const TopupCardsContextState: Topup_CardsContextType =
    React.useContext(Topup_CardsContext);
  const topupOptionsContextState: TopupOptionsContextType =
    React.useContext(TopupOptionsContext);
  const [isOpen, setIsOpen] = React.useState(false);
  const [cardsList, setCardsList] =
    React.useState<
      null | {id: string, label: string, icon: string, iconColor: string}[],
    >(null);
  const [selectedCard, setSelectedCard] = React.useState(null);
  const [cvv, setCvv] = React.useState(null);
  const dispatch = useDispatch();
  const reduxState: ReducerTypes = useSelector((state) => state);
  React.useEffect(() => {
    getCardsList();
  }, []);

  const selectCard = (element) => {
    console.log('you shoose ', element);
    setSelectedCard(element);
    setIsOpen(false);
    props.cardInfo.current = {
      ...props.cardInfo.current,
      savedCardInfo: {
        cardId: element.id,
        cvv2: null,
        maskedCardNumber: element.maskedCardNumber,
      },
      saveCardFlag: 'Y',
    };
  };
  const getCardsList = async () => {
    console.log('here is the start');
    let newCardList = [];
    try {
      const response = await API.API_Calls.Payments.getConsumerSavedCard({
        consumerPartyId: reduxState.UserDetails.consumerId,
      });
      if (response.withError === true) {
        setLoading(false);

        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger', false),
        );
      }
      if (response.body.length === 0) {
        setCardsList([]);
      } else {
        let processedCard;
        newCardList = response.body;
        const defaultCard = newCardList.find((element, index) => {
          if (element.isPrimary === true) {
            processedCard = element;
            selectCard({
              maskedCardNumber: element.maskedCardNumber,
              icon: element.maskedCardNumber,
              label: element.cardAlias,
              id: element.savedCardId,
              cardAlias: element.cardAlias,
            });
            delete newCardList[index];
            newCardList.unshift(processedCard);
          }
          return element.isPrimary === true;
        });

        newCardList = newCardList.map((element) => {
          return {
            maskedCardNumber: element.maskedCardNumber,
            icon: element.maskedCardNumber,
            label: element.cardAlias,
            id: element.savedCardId,
            cardAlias: element.cardAlias,
          };
        });

        setCardsList(newCardList);
      }
    } catch (e) {
      console.log(e);
      return dispatch(
        SetToast(API.getErrorMessage(e.errorCode), 'danger', false),
      );
    }
  };

  const toggleOpen = () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    setIsOpen(!isOpen);
  };

  const addNewCard = () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    TopupCardsContextState.cardManage.setCardPage('addNewCard');
  };

  const changePassword = (password) => {
    console.log('inside', password);
    setCvv(password);
    props.cardInfo.current = {
      ...props.cardInfo.current,
      savedCardInfo: {
        cardId: props.cardInfo.current.savedCardInfo.cardId,
        cvv2: password,
        maskedCardNumber: props.cardInfo.current.savedCardInfo.maskedCardNumber,
      },
    };
  };

  const onSubmit = async (values) => {
    await props.validateTxn({cvv, ...selectedCard});

    TopupCardsContextState.cardManage.setCardPage('savedCardConfirm');
  };

  return (
    <View style={{width: '100%'}}>
      <FormBody
        handleKeyboard={Platform.OS === 'ios' ? true : false}
        backgroundColor={'transparent'}
        containerStyle={{padding: 0}}>
        <Card>
          <View style={style.mainContainer}>
            <View style={style.row}>
              <View style={style.iconContainer}>
                <Icon
                  name={'Visa'}
                  width={30}
                  height={30}
                  fill={'blue'}
                  style={style.icon}
                />
                <Icon
                  name={'Mastercard'}
                  width={30}
                  height={30}
                  style={style.icon}
                />
                <Icon name={'MADA'} width={30} height={30} fill={'#000'} />
              </View>
            </View>
            <TouchableOpacity
              style={style.cardSelectionField}
              onPress={toggleOpen}>
              <Text size={4} weight={'bold'} color={AppStyles.base_color_1}>
                {cardsList === null ? (
                  <ActivityIndicator
                    color={AppStyles.primary_color_3}
                    size={'small'}
                  />
                ) : selectedCard === null ? (
                  'Please select card'
                ) : (
                  selectedCard.maskedCardNumber
                )}
              </Text>
              <Icon
                name={'DownArrow'}
                width={20}
                height={20}
                fill={AppStyles.primary_color_3}
              />
            </TouchableOpacity>
            {isOpen === true && (
              <View>
                <TouchableOpacity onPress={addNewCard} style={style.row}>
                  <Text
                    size={4}
                    weight={'regular'}
                    color={AppStyles.base_color_1}>
                    Add new card
                  </Text>
                  <View style={style.row}>
                    <Icon
                      name={'Visa'}
                      width={25}
                      height={25}
                      fill={AppStyles.primary_color_2}
                      style={style.icon}
                    />
                    <Icon
                      name={'Mastercard'}
                      width={25}
                      height={25}
                      style={style.icon}
                    />
                    <Icon
                      name={'MADA'}
                      width={25}
                      height={25}
                      fill={'#000'}
                      style={style.icon}
                    />
                  </View>
                </TouchableOpacity>
                {cardsList === null ? (
                  <ActivityIndicator
                    size={'small'}
                    color={AppStyles.primary_color_3}
                  />
                ) : (
                  cardsList.map((card) => (
                    <TouchableOpacity
                      onPress={() => selectCard(card)}
                      style={style.row}>
                      <Text
                        size={4}
                        weight={'regular'}
                        color={AppStyles.base_color_1}>
                        {card.maskedCardNumber}
                      </Text>
                      {/*<View style={style.row}>*/}
                      {/*    <Icon name={card.icon} width={30} height={30} fill={card.iconColor || '#000'}*/}
                      {/*          style={style.icon}/>*/}
                      {/*</View>*/}
                    </TouchableOpacity>
                  ))
                )}
              </View>
            )}
            {selectedCard === null || isOpen === true ? null : (
              <InputField
                name={'cvv'}
                label={'cvv'}
                value={cvv}
                style={{width: '30%', marginTop: 10, marginBottom: 10}}
                styleType={1}
                placeholder={'ccv'}
                onChange={changePassword}
                type={'text'}
                keyboardType={'numeric'}
                maxLength={3}
              />
            )}
          </View>
        </Card>
        <Button
          label={'Next'}
          action={onSubmit}
          type={'primary'}
          style={style.submitButton}
        />
      </FormBody>
    </View>
  );
};
