// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import style from './cardSelection.input.style';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import {Util} from '../../util';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import type {Topup_CardsContextType} from './index.type';
import {Topup_CardsContext} from './index';
import InputField from "../../components/inputFields/TextInputField"
import { useDispatch, useSelector } from "react-redux";
import { SetToast } from "../../redux/redux.actions/setToast";
import API from "../../api";

type Props = {};
export const _CardSelectionInput = (props: Props): * => {
    const TopupCardsContextState: Topup_CardsContextType = React.useContext(Topup_CardsContext);
    const [isOpen, setIsOpen] = React.useState(false);
    const [cardsList, setCardsList] = React.useState<null | { id: string, label: string, icon: string, iconColor: string }[]>(null);
    const [selectedCard,setSelectedCard]=React.useState(null)
    const [cvv,setCvv]=React.useState(null)
    const dispatch = useDispatch();
    const reduxState: ReducerTypes = useSelector(state => state);
    React.useEffect(() => {
        getCardsList()
    }, []);

    const getCardsList = async () => {
        console.log("here is the start");
        let newCardList =[]
        try {

            const response = await API.API_Calls.Payments.getConsumerSavedCard({
                consumerPartyId: reduxState.UserDetails.consumerId,
            });
            if (response.withError === true) {
                setLoading(false)

                return dispatch(SetToast(API.getErrorMessage(response.errorCode), "danger"));
            }
            if (response.body.length === 0) {
                setCardsList([]);
            } else {
                let processedCard
                newCardList =response.body
                const defaultCard = newCardList.find((element,index) =>{
                    if (element.isPrimary === true) {
                        processedCard=element
                        setSelectedCard({
                            maskedCardNumber:element.maskedCardNumber,
                            icon: element.maskedCardNumber,
                            label: element.cardAlias,
                            id: element.savedCardId,
                            cardAlias:element.cardAlias})
                        delete newCardList[index]
                        newCardList.unshift(processedCard)

                    }
                    return element.isPrimary === true});


                console.log("came to the end");
                    newCardList=newCardList.map(element=>{return({

                                          maskedCardNumber:element.maskedCardNumber,
                                          icon: element.maskedCardNumber,
                                          label: element.cardAlias,
                                          id: element.savedCardId,
                                          cardAlias:element.cardAlias
                        })})


                setCardsList(newCardList)
                }

        } catch (e) {
            console.log(e);
            return dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));

        }
    };

    const toggleOpen = () => {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        setIsOpen(!isOpen);
    };

    const addNewCard = () => {
        Util.Functions.LayoutAnimation('easeInEaseOut');
        console.log('ADDD');
        TopupCardsContextState.cardManage.setCardPage('addNewCard');
    };



    const getTxnType = (cardNumber: string) => {
        const type = Util.Functions.GetCreditCardType(cardNumber);
        switch (type) {
            case Util.Constants.CREDIT_CARD_TYPES.MADA:
                return (Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA);
            case Util.Constants.CREDIT_CARD_TYPES.VISA:
                return (Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA);
            case Util.Constants.CREDIT_CARD_TYPES.MASTER:
                return (Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER);
            default:
                return (Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA);
        }
    };
    const selecteCard=(element)=>{
        set
    }


    return (
        <View style={style.mainContainer}>
            <TouchableOpacity style={style.cardSelectionField} onPress={toggleOpen}>
                <Text size={4} weight={'bold'} color={AppStyles.base_color_1}>
                    {
                        cardsList === null ? <ActivityIndicator color={AppStyles.primary_color_3} size={'small'}/> :
                          cardsList.length===0?'Please select':selectedCard.maskedCardNumber
                    }
                </Text>
                <Icon name={'DownArrow'} width={20} height={20} fill={AppStyles.primary_color_3}/>
            </TouchableOpacity>
            {
                isOpen === true &&
                <View>
                    <TouchableOpacity onPress={addNewCard} style={style.row}>
                        <Text size={4} weight={'regular'} color={AppStyles.base_color_1}>
                            Add new card
                        </Text>
                        <View style={style.row}>
                            <Icon name={'Visa'} width={25} height={25} fill={AppStyles.primary_color_2}
                                  style={style.icon}/>
                            <Icon name={'Mastercard'} width={25} height={25}
                                  style={style.icon}/>
                            <Icon name={'MADA'} width={25} height={25} fill={'#000'} style={style.icon}/>
                        </View>
                    </TouchableOpacity>
                    {
                        cardsList === null ? <ActivityIndicator size={'small'} color={AppStyles.primary_color_3}/>
                            :
                            cardsList.map((card) => (
                                <TouchableOpacity onPress={setSelectedCard} style={style.row}>
                                    <Text size={4} weight={'regular'} color={AppStyles.base_color_1}>
                                        {card.maskedCardNumber}
                                    </Text>
                                    {/*<View style={style.row}>*/}
                                    {/*    <Icon name={card.icon} width={30} height={30} fill={card.iconColor || '#000'}*/}
                                    {/*          style={style.icon}/>*/}
                                    {/*</View>*/}
                                </TouchableOpacity>
                            ))
                    }






                </View>
            }
            {(selectedCard===null||isOpen===true)?null:<InputField
              name={"cvv"}
              value={cvv}
              style={{width:"30%",marginTop:10}}
              styleType={1}
              placeholder={"ccv"}
              onChange={setCvv}
              type={'text'}
              keyboardType={'numeric'}
              maxLength={3}/>}
        </View>
    );
};
