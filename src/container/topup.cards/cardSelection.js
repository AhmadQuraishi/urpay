// @flow
import * as React from "react";
import { TouchableOpacity, View, Animated, ScrollView } from "react-native";
import style from "./cardSelection.style";
import Icon from "../../components/Icons";
import { Button_Icon } from "../../components/Button.Icon";
import { AppStyles } from "../../App.style";
import { Topup_CardsContext } from "./index";
import type { Topup_CardsContextType } from "./index.type";
import { _CardSelectionInput } from "./cardSelection.input";
import { _AddNewCard } from "./cardSelection.add";
import Card from "../../components/Card";
import { Util } from "../../util";
import { _AddCardConfirmation } from "./cardSelection.add.confirm";
import API from "../../api";
import { SetToast } from "../../redux/redux.actions/setToast";
import { useDispatch, useSelector } from "react-redux";
import type { TopupOptionsContextType } from "../topup.options/index.type";
import { TopupOptionsContext } from "../topup.options";
import MicroSite from "../../components/MicrositeWebView";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { GradientContainer } from "../../components/GradientContainer";
import Text from "../../components/Text";
import { Loader } from "../../components/Loader";
import { _SaveCardConfirmation } from "./cardSelection.savedCard.conform";

type Props = {};
export const _CardSelection = (props: Props): * => {
    const topupOptionsContextState: TopupOptionsContextType = React.useContext(TopupOptionsContext);
    const TopupCardsContextState: Topup_CardsContextType = React.useContext(Topup_CardsContext);
    const [screenWidth, setScreenWidth] = React.useState(null);
    const [isAddNewCard, setIsAddNewCard] = React.useState(false);
    const [microSiteURL, setMicroSiteURL] = React.useState(null);
    const [submitting, setSubmitting] = React.useState(false);
    const animationRef = React.useRef(new Animated.Value(0)).current;
    const cardInfo = React.useRef({
      cardNum: null,
      cardHolderName: null,
      cvv2: null,
      expiryDate: null,
      savedCardInfo: {
        cardId: null,
        cvv2: null,
        maskedCardNumber: null,
      },
      saveCardFlag: null,
    });
    const initiateResponseRef = React.useRef();
    const dispatch = useDispatch();
    const { t } = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    React.useEffect(() => {
      console.log("here is the change", TopupCardsContextState?.cardManage?.cardPage);
      switch (TopupCardsContextState?.cardManage?.cardPage) {
        case "addNewCard":
          Animated.timing(animationRef, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
          }).start();
          break;
        case "addNewCardConfirm":
          Animated.timing(animationRef, {
            toValue: 2,
            duration: 250,
            useNativeDriver: true,
          }).start();
          break;
        case "savedCardConfirm":
          Animated.timing(animationRef, {
            toValue: 3,
            duration: 250,
            useNativeDriver: true,
          }).start();
          break;
        case "addNewCardResult":
          Animated.timing(animationRef, {
            toValue: 4,
            duration: 250,
            useNativeDriver: true,
          }).start();

          break;
        default:
          console.log("REACHED");
          Animated.timing(animationRef, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
          }).start();
      }
    }, [TopupCardsContextState]);


    const onLayout = ({ nativeEvent }) => {
      setScreenWidth(nativeEvent.layout.width);
    };

    const validateTxn = async (values) => {
      try {
        setSubmitting(true);
        const amount = parseFloat(topupOptionsContextState.amt);
        const response = await API.API_Calls.Payments.validateCardTopUp({
          amt: amount,
          cardNetwork: values.cardHolderName === undefined ? getTxnType(values.maskedCardNumber.replace("*", 1)) : getTxnType(values.cardNumber),
          currency: Util.Constants.CURRENCY,
          walletNum: reduxState.UserDetails.wallets[0].id,
        });

        if (response.withError === true) {
          setSubmitting(false);
          console.log(API.getErrorMessage(e));
          dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));
        } else {
          setSubmitting(false);
          const fees = parseFloat(response.body[0].feeAmt.value);
          const vat = parseFloat(response.body[0].vatAmt.value);
          Util.Functions.LayoutAnimation("easeInEaseOut");
          const total = fees + vat + amount;
          TopupCardsContextState.cardManage.validation.setValidationData({ fee: fees, vat: vat, total: total });


        }
      } catch (e) {
        setSubmitting(false);
        console.log(e);
        dispatch(SetToast(API.getErrorMessage(e.errorCode), "danger"));
      }
    };
    const onSubmit = (values) => {

      validateTxn();
    };
    /**
     * initiate the payment, in case of 2D will call props.onSuccess in case of 3D security will open the microsite
     * @param cardDetails
     * @returns {Promise<unknown>}
     */
    const submitPayment = React.useCallback(async () => {
      setSubmitting(true);
      const walletNumber = reduxState.UserDetails.wallets[0].id;
      const amount = parseFloat(topupOptionsContextState.amt.replace(/,/g, ""));
      let rowCcv;
      let requestType;
      if (cardInfo.current.saveCardFlag === "Y") {
        rowCcv = cardInfo.current.savedCardInfo.cvv2;
        requestType = getTxnType(cardInfo.current.savedCardInfo.maskedCardNumber.replace("*", "1"));
      } else {
        rowCcv = cardInfo.current.cvv2;
        requestType = getTxnType(cardInfo.current.cardNum);
      }
      console.log("here is the new33", cardInfo.current);
      const cvv = await Util.Functions.RSAEncryption(rowCcv);

      try {

        txnRequestType = Util.Functions.GetCreditCardType(cardInfo.current.cardNum);
        let request = {};
        if (cardInfo.current.saveCardFlag === "Y") {
          request = {
            amt: amount,
            walletNum: walletNumber,
            consumerId: reduxState.UserDetails.consumerId,
            txnRequestType: requestType,
            currency: Util.Constants.CURRENCIES_LIST.SAR,
            savedCardInfo: {
              cardId: cardInfo.current.savedCardInfo.cardId,
              cvv2: cvv,
            },
            saveCardFlag: "Y",
            isSavedCard: true,
          };
        } else {
          const [cardNum, name] = await Promise.all([
            Util.Functions.RSAEncryption(cardInfo.current.cardNum),
            Util.Functions.RSAEncryption(cardInfo.current.cardHolderName),
          ]);
          request = {
            txnRequestType: requestType,
            amt: amount,
            cardHolderName: name,
            cardNum: cardNum,
            consumerId: reduxState.UserDetails.consumerId,
            walletNum: walletNumber,
            currency: Util.Constants.CURRENCIES_LIST.SAR,
            cvv2: cvv,
            displayNumber: cardInfo.current.cardNum.substring(0, 4),
            type: Util.Constants.TOPUP_TYPES.CREDIT,
            walletNum: walletNumber,
            expiryDate: cardInfo.current.expiryDate,
            cardNetwork: Util.Functions.GetCreditCardType(cardInfo.current.cardNum),
            setPrimaryFlag: cardInfo.current.isPrimary,
          };
          console.log("here is youe deleiverd requers", request);
        }
        var initiateResponse = await API.API_Calls.Payments.initiateCardTopUp(request);
        setSubmitting(false);
        if (initiateResponse.withError === true) {
          dispatch(SetToast(API.getErrorMessage(initiateResponse.errorCode), "danger"));

          return Promise.reject();
        } else {
          if (initiateResponse.body.require3DSecurity === false && (initiateResponse.body.status === Util.Constants.PAYMENT_STATUSES.SUCCESS || initiateResponse.body.status === "3DS_REDIRECT")) {

            //props.onSuccess(validateData.total);
          } else if (initiateResponse.body.require3DSecurity === false && (initiateResponse.body.status == !Util.Constants.PAYMENT_STATUSES.SUCCESS || initiateResponse.body.status == !"3DS_REDIRECT")) {
            dispatch(SetToast(API.getErrorMessage(initiateResponse.errorCode), "danger"));
          } else if (initiateResponse.body.require3DSecurity === true) {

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
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));

        return Promise.reject();
      }

    }, [cardInfo.current]);


    const confirmPayment = useCallback(async () => {
      setSubmitting(true);
      const amount = parseFloat(topupOptionsContextState.amt.replace(/,/g, ""));
      const walletNumber = reduxState.UserDetails.wallets[0].id;

      //todo we have to check with BE what other statuses we have to handle and what related messages
      try {
        const confirmResponse = await API.API_Calls.Payments.confirmCardTopUp({
          txnRefNum: initiateResponseRef.current.body.txnRefNum,
          paymentRefNum: initiateResponseRef.current.body.paymentRefNum,
          amt: initiateResponseRef.current.body.amt,
          currency: "SAR",
          walletNum: walletNumber,
        });
        setSubmitting(false);
        if (confirmResponse.withError === true || confirmResponse.body.status !== "SUCCESS") {
          dispatch(SetToast(API.getErrorMessage(confirmResponse.errorCode), "danger"));
          TopupCardsContextState.cardManage.setCardPage("addNewCardResult");
          return;
        } else {
          //redirect to the success page

          props.onSuccess(amount);
          TopupCardsContextState.cardManage.setCardPage("addNewCardResult");

        }
      } catch (e) {
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), "danger"));
        TopupCardsContextState.cardManage.setCardPage("addNewCardResult");

      }
    }, [initiateResponseRef.current]);

    const closeMicroSite = (isForcedClose: boolean, withError: boolean, paymentId) => {
      if (isForcedClose) {
        dispatch(SetToast(t("topUp.messages.2"), "warning"));
        setMicroSiteURL(null);
        setSubmitting(false);
        return;
      }
      setMicroSiteURL(null);
      confirmPayment();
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
    const icon = () => {
      return (<Icon name={"Animation_Payment_Success"} />);
    };
    const message = () => {

      return (`${t("topUp.messages.1")}\n ${parseFloat(topupOptionsContextState.amt)} ${Util.Constants.CURRENCY} ${t("successPage.wasSuccessful")}`);

    };

    return (
      <View>
        <Animated.View onLayout={onLayout} style={{
          flexDirection: "row",
          width: Util.Functions.GetDeviceDimensions().width * 5,
          transform: [{
            translateX: animationRef.interpolate({
              inputRange: [0, 1, 2, 3, 4],
              outputRange: [0, -props.widthRef, -props.widthRef * 2, -props.widthRef * 3, -props.widthRef * 4],
            }),
          }],
        }}>
          {
            screenWidth === null ? null :
              <View style={{ width: props.widthRef, flexDirection: "row" }}>


                <Card>
                  <View style={style.row}>
                    <View style={style.iconContainer}>
                      <Icon name={"Visa"} width={30} height={30} fill={"blue"} style={style.icon} />
                      <Icon name={"Mastercard"} width={30} height={30} style={style.icon} />
                      <Icon name={"MADA"} width={30} height={30} fill={"#000"} />
                    </View>
                    <Button_Icon icon={"Cancel"} color={AppStyles.primary_color_3} size={15}
                                 onPress={TopupCardsContextState.close} />
                  </View>
                  <_CardSelectionInput validateTxn={validateTxn} cardInfo={cardInfo} />

                </Card>
                <Card>
                  {
                    ( TopupCardsContextState?.cardManage?.cardPage === "addNewCard" || TopupCardsContextState?.cardManage?.cardPage === "addNewCardConfirm")&&
                    <_AddNewCard validateTxn={validateTxn} cardInfo={cardInfo} />
                  }

                </Card>


                <Card>
                  {
                    TopupCardsContextState?.cardManage?.cardPage === "addNewCardConfirm" &&
                    <View>
                      <Button_Icon icon={"Cancel"} color={AppStyles.primary_color_3} size={15}
                                   style={style.closeButton}
                                   onPress={() => TopupCardsContextState.cardManage.setCardPage("addNewCard")} />
                      <_SaveCardConfirmation cardInfo={cardInfo} submitPayment={submitPayment} />
                    </View>}
                </Card>

                <Card>
                  {TopupCardsContextState?.cardManage?.cardPage === "savedCardConfirm" &&
                  <View>
                    <Button_Icon icon={"Cancel"} color={AppStyles.primary_color_3} size={15}
                                 style={style.closeButton}
                                 onPress={() => TopupCardsContextState.cardManage.setCardPage(null)} />

                    <_AddCardConfirmation submitPayment={submitPayment} />
                  </View>}
                </Card>


                <Card style={{ padding: 0 ,overflow:"hidden"}}>
                  {TopupCardsContextState?.cardManage?.cardPage === "addNewCardResult" &&
                  <GradientContainer colors={AppStyles.gradiant_color_1} style={{flex: 1}}>

                    <View style={{width:350,height:250,position:"absolute",top:-70}}>
                      {
                        icon()
                      }

                    </View>
<View style={{marginTop:120,alignSelf:"center"}}>
                    <Text size={9} weight={"bold"}>
                      {
                        message()
                      }
                    </Text>
                    <View style={{}}  />
                    <Text size={6} weight={"regular"} style={[style.bigText, { marginBottom: 10 }]}>
                      {Util.Functions.DateTimeFormat(new Date(), true)}

                    </Text>
</View>
                    </GradientContainer>}
                </Card>
              </View>
          }
        </Animated.View>
        {
          microSiteURL !== null &&
          <MicroSite url={microSiteURL} titleText={`Top Up ${Util.Functions.MoneyFormat(topupOptionsContextState.total)}`}
                     close={closeMicroSite} />
        }
        {
          submitting && <Loader visible={true} />
        }
      </View>
    );
  }
;
