// @flow
import * as React from 'react';
import {TouchableOpacity, View, Animated} from 'react-native';
import style from './cardSelection.style';
import Icon from '../../components/Icons';
import {Button_Icon} from '../../components/Button.Icon';
import {AppStyles} from '../../App.style';
import {Topup_CardsContext} from './index';
import type {Topup_CardsContextType} from './index.type';
import Button from '../../components/Button';
import {_CardSelectionInput} from './cardSelection.input';
import {_AddNewCard} from './cardSelection.add';
import Card from '../../components/Card';
import {Util} from '../../util';
import {_AddCardConfirmation} from './cardSelection.add.confirm';
import {ConfirmSlider} from '../../components/ConfirmSlider';
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { useDispatch, useSelector } from "react-redux";
import type { TopupOptionsContextType } from "../topup.options/index.type";
import { TopupOptionsContext } from "../topup.options";

type Props = {};
export const _CardSelection = (props: Props): * => {
  const topupOptionsContextState:TopupOptionsContextType = React.useContext(TopupOptionsContext)
  const TopupCardsContextState: Topup_CardsContextType = React.useContext(Topup_CardsContext);
        const [screenWidth, setScreenWidth] = React.useState(null);
        const [isAddNewCard, setIsAddNewCard] = React.useState(false);
        const animationRef = React.useRef(new Animated.Value(0)).current;
  const dispatch = useDispatch();
  const reduxState: ReducerTypes = useSelector(state => state);
        React.useEffect(() => {
            switch (TopupCardsContextState?.cardManage?.cardPage) {
                case 'addNewCard':
                    Animated.timing(animationRef, {
                        toValue: 1,
                        duration: 250,
                        useNativeDriver: true,
                    }).start();
                    break;
                case 'addNewCardConfirm':
                    Animated.timing(animationRef, {
                        toValue: 2,
                        duration: 250,
                        useNativeDriver: true,
                    }).start();
                    break;
                case 'addNewCardResult':
                    Animated.timing(animationRef, {
                        toValue: 3,
                        duration: 250,
                        useNativeDriver: true,
                    }).start();
                    break;
                default:
                    console.log('REACHED');
                    Animated.timing(animationRef, {
                        toValue: 0,
                        duration: 250,
                        useNativeDriver: true,
                    }).start();
            }
        }, [TopupCardsContextState]);


        const onLayout = ({nativeEvent}) => {
            setScreenWidth(nativeEvent.layout.width);
        };
  const validateTxn = async () => {
    try {

      const response = await API.API_Calls.Payments.validateCardTopUp({
        amt: parseFloat(topupOptionsContextState.amt),
        cardNetwork:TopupCardsContextState.cardManage.Initiation.InitiationData.saveCardFlag==="Y"? Util.Functions.GetCreditCardType(selectedCard.maskedCardNumber.replace("*", 1)):Util.Functions.GetCreditCardType(TopupCardsContextState.cardManage.Initiation.InitiationData.cardNetwork) ,
        currency: Util.Constants.CURRENCY,
        walletNum: reduxState.UserDetails.wallets[0].id,
      });

      if (response.withError === true) {
        console.log(API.getErrorMessage(e));
        dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));
      } else {

        const fees = parseFloat(response.body[0].feeAmt.value);

        const vat = parseFloat(response.body[0].vatAmt.value);

        Util.Functions.LayoutAnimation("easeInEaseOut");

        const total = fees + vat + amount;
        TopupCardsContextState.setValidationData({ fee: fees, vat: vat, total: total });
        console.log("we reach the end now ");
        TopupCardsContextState.setCardPage('addNewCardConfirm')

      }
    } catch (e) {
      console.log(e)
      dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));
    }
  };
  const onSubmit = (values) => {

    validateTxn()
  };
  /**
   * initiate the payment, in case of 2D will call props.onSuccess in case of 3D security will open the microsite
   * @param cardDetails
   * @returns {Promise<unknown>}
   */
  const submitPayment = async () => {
    const walletNumber = reduxState.UserDetails.wallets[0].id;
    const amount = parseFloat(topupOptionsContextState.amt.replace(/,/g, ""));
    let rowCcv = cardDetails.isSavedCard ? cardDetails.savedCardInfo.cvv2 : cardDetails.cvv;
    console.log("this is row", rowCcv);
    setSubmitting(true);
    try {

      const txnRequestType = Util.Functions.GetCreditCardType(cardDetails.cardNumber);
      let requestType;
      let request = {};
      if (TopupCardsContextState.cardManage.Initiation.InitiationData.saveCardFlag==="Y") {
        const cvv = await Util.Functions.RSAEncryption(rowCcv);
        requestType = getTxnType(cardDetails.savedCardInfo.maskedCardNumber.replace("*", "1"));
        request = {
          amt: amount,
          walletNum: walletNumber,
          consumerId: reduxState.UserDetails.consumerId,
          txnRequestType: requestType,
          currency: Util.Constants.CURRENCIES_LIST.SAR,
          savedCardInfo: {
            cardId: TopupCardsContextState.cardManage.Initiation.InitiationData.savedCardInfo.cardId,
            cvv2: cvv,
          },
          saveCardFlag: "Y",
          isSavedCard: true,
        };
      } else {
        const [cardNum, name, cvv] = await Promise.all([
          Util.Functions.RSAEncryption(TopupCardsContextState.cardManage.Initiation.InitiationData.cardNum),
          Util.Functions.RSAEncryption(TopupCardsContextState.cardManage.Initiation.InitiationData.cardHolderName),
          Util.Functions.RSAEncryption(rowCcv),
        ]);
        requestType = getTxnType(cardDetails.cardNumber);
        request = {
          txnRequestType: requestType,
          amt: amount,
          cardHolderName: name,
          cardNum: cardNum,
          consumerId: reduxState.UserDetails.consumerId,
          walletNum: walletNumber,
          currency: Util.Constants.CURRENCIES_LIST.SAR,
          cvv2: cvv,
          displayNumber: TopupCardsContextState.cardManage.Initiation.InitiationData.cardNum.substring(0, 4),
          type: Util.Constants.TOPUP_TYPES.CREDIT,
          walletNum: walletNumber,
          expiryDate: TopupCardsContextState.cardManage.Initiation.InitiationData.expiryDate,
          cardNetwork: Util.Functions.GetCreditCardType(cardDetails.cardNumber),
        };
      }
      var initiateResponse = await API.API_Calls.Payments.initiateCardTopUp(request);

      if (initiateResponse.withError === true) {
        dispatch(SetToast(API.getErrorMessage(initiateResponse.errorCode), "danger"));
        stopLoader();
        return Promise.reject();
      } else {
        if (initiateResponse.body.require3DSecurity === false && (initiateResponse.body.status === Util.Constants.PAYMENT_STATUSES.SUCCESS || initiateResponse.body.status === "3DS_REDIRECT")) {

          //props.onSuccess(validateData.total);
        } else if (initiateResponse.body.require3DSecurity === false && (initiateResponse.body.status == !Util.Constants.PAYMENT_STATUSES.SUCCESS || initiateResponse.body.status == !"3DS_REDIRECT")) {
          dispatch(SetToast(API.getErrorMessage(initiateResponse.errorCode), "danger"));
        } else if (initiateResponse.body.require3DSecurity === true) {
          setSubmitting(false);
          //return reject just to return the slider to original place
          let microSiteURL = initiateResponse.body.callBack3DSecurityURL;
          microSiteURL = microSiteURL.replace(/amp;/g, "");
          setMicroSiteURL(microSiteURL);
          //set the response in ref to be able to access it in confirm payment
          initiateResponseRef.current = initiateResponse;
          console.log("initiateResponseRef.current.body.amt ", initiateResponseRef.current.body.amt);
          return Promise.reject();
        }
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
      stopLoader();
      return Promise.reject();
    }

  };




  return (
            <Animated.View onLayout={onLayout} style={{
                flexDirection: 'row',

                transform: [{
                    translateX: animationRef.interpolate({
                        inputRange: [0, 1, 2, 3],
                        outputRange: [0, -screenWidth, -screenWidth * 2, -screenWidth * 3],
                    }),
                }],
            }}>
                {
                    screenWidth === null ? null :
                        <>

                          <Card style={{width: screenWidth}} >
                            {
                              TopupCardsContextState?.cardManage?.cardPage === 'addNewCard'? <_AddNewCard/>:<_AddNewCard/>
                            }

                          </Card>
                            <Card style={{ width: screenWidth,padding: 10}}>
                                <View style={style.row}>
                                    <View style={style.iconContainer}>
                                        <Icon name={'Visa'} width={30} height={30} fill={'blue'} style={style.icon}/>
                                        <Icon name={'Mastercard'} width={30} height={30} style={style.icon}/>
                                        <Icon name={'MADA'} width={30} height={30} fill={'#000'}/>
                                    </View>
                                    <Button_Icon icon={'Cancel'} color={AppStyles.primary_color_3} size={15}
                                                 onPress={TopupCardsContextState.close}/>
                                </View>
                                <_CardSelectionInput/>
                              <Button label={'Next'} action={validateTxn} type={'primary'} style={style.submitButton}/>
                            </Card>


                                <Card style={{width: screenWidth}}>
                                    {
                                        TopupCardsContextState?.cardManage?.cardPage === 'addNewCardConfirm' &&
                                        <_AddCardConfirmation/>
                                    }
                                </Card>
                                <ConfirmSlider onConfirm={onSubmit} isDisabled={false} placeholder={'Slide to Pay'}/>
                            <Card style={{width: screenWidth}}>

                            </Card>
                        </>
                }
            </Animated.View>
        );
    }
;
