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

type Props = {};
export const _CardSelection = (props: Props): * => {
        const TopupCardsContextState: Topup_CardsContextType = React.useContext(Topup_CardsContext);
        const [screenWidth, setScreenWidth] = React.useState(null);
        const [isAddNewCard, setIsAddNewCard] = React.useState(false);
        const animationRef = React.useRef(new Animated.Value(0)).current;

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


        const onSubmit = (values) => {

        };
  const validateTxn = async () => {
    try {

      const amount = parseFloat(TopupCardsContextState?.cardManage.validation.amt.replace(/,/g, ""));
      const response = await API.API_Calls.Payments.validateCardTopUp({
        amt: amount,
        transactionRequestType:selectedCard.maskedCardNumber.replace("*", 1) ,
        currency: Util.Constants.CURRENCY,
        walletNum: reduxState.UserDetails.wallets[0].id,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));
      } else {

        const fees = parseFloat(response.body[0].feeAmt.value);

        const vat = parseFloat(response.body[0].vatAmt.value);

        Util.Functions.LayoutAnimation("easeInEaseOut");

        const total = fees + vat + amount;
        TopupCardsContextState.setValidationData({ fee: fees, vat: vat, total: total });
        TopupCardsContextState.setInitiationData({
          savedCardInfo: {
            cardId: selectedCard.id,
            cvv2: cvv
          },
          saveCardFlag: "Y"
        })
        TopupCardsContextState.setCardPage('addNewCardConfirm')

      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));
    }
  };
        console.log('----->', TopupCardsContextState.cardManage);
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
                            <Card style={{width: screenWidth, padding: 10}}>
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
                                <Button label={'Next'} action={onSubmit} type={'primary'} style={style.submitButton}/>
                            </Card>
                            <Card style={{width: screenWidth}}>
                                {
                                    TopupCardsContextState?.cardManage?.cardPage === 'addNewCard' && <_AddNewCard/>
                                }
                            </Card>
                            <View style={{width: screenWidth}}>
                                <Card>
                                    {
                                        TopupCardsContextState?.cardManage?.cardPage === 'addNewCardConfirm' &&
                                        <_AddCardConfirmation/>
                                    }
                                </Card>
                                <ConfirmSlider onConfirm={onSubmit} isDisabled={false} placeholder={'Slide to Pay'}/>
                            </View>
                            <Card style={{width: screenWidth}}>

                            </Card>
                        </>
                }
            </Animated.View>
        );
    }
;
