//@flow
import React, { useEffect, useRef } from "react";
import {
  TextInput,
  View,

  Platform,
  Animated,
  KeyboardAvoidingView,
  Keyboard,
  TouchableWithoutFeedback,
  ScrollView,
} from "react-native";
import _ from "lodash";
import { style } from "./style";
import API from "../../api";
import Text from "../Text";
import { AppHeader } from "../AppHeader";
import Button from "../Button";
import { Util } from "../../util";
import { Amount } from "../Amount";
import { useTranslation } from "react-i18next";
import Switcher from "../inputFields/Switcher";
import { AppStyles } from "../../App.style";
import type { ReducerTypes } from "../../redux/redux.reducers";
import { useSelector } from "react-redux";
import InputField from "../inputFields/TextInputField";
import { Form } from "../Form";
import FormBody from "../FormBody";
import { SelectInput } from "../inputFields/SelectInput";
import { Field } from "formik";
import { EnterAmount_AmountSection } from "./amountSection";
import { EnterAmount_SplitBillGroup } from "./splitBillGroup";
import { EnterAmount_LimitInfo } from "./limitInfo";
import Icons from "../Icons";

export type EnterAmountExtraFieldsType = { includeFees?: boolean, purposeOfTransfer?: string, description?: stting }
export type EnterAmountActionType = (enteredAmt: string, formatedAmt: string, extraFields: EnterAmountExtraFieldsType) => void
export type InfoLimitsType = { groupInMaxLimit: number, groupOutMaxLimit: number, walletInLimit: number, walletOutLimit: number }
type Props = {
  headerTitle: string,
  showAccountInfo?: boolean,
  txnType: string,//check constants
  currency: string,
  remaining: string,
  closeIcon: string,
  closeAction: ()=>void,
  decimalFormatted: boolean,
  showIncludeFeesToggle: boolean,
  /*this will be used in case we need to show a message.
  ex:when we try to send a money for non URPay mobile
  * */

  message: string,
  action: (enteredAmt: string, formatedAmt: string, extraFields: { includeFees?: boolean, purposeOfTransfer?: string, note?: string, description?: stting, }) => void,
  disableButton: boolean,
};

const Pages_EnterAmt = (props: Props) => {
  const { t } = useTranslation();
  const [creditCardsLimit, setCreditCardLimits] = React.useState([]);
  const [cards, setCards] = React.useState([]);
  const reduxState: ReducerTypes = useSelector(state => state);
  const [includeFeesFlag, setIncludeFeesFlag] = React.useState(null);
  const [loading, setLoader] = React.useState(false);
  const [consumedLimit, setConsumedLimit] = React.useState(0);
  const [txnMaxLimit, setTxnMaxLimit] = React.useState(0);
  const [showInfoLimit, setShowInfoLimit] = React.useState(false);
  //this will have the information about the transaction limit, will be used inside info modal
  const infoLimitsDetails = React.useRef<InfoLimitsType>({});
  const amountToSend = React.useRef(0);
  const shakeAnimation = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    getConsumedLimit();
    getTxnLimitMax();
  }, []);

  /**
   * Get consumed limit based on transaction
   * @returns {Promise<void>}
   */
  const getConsumedLimit = async () => {
    try {
      setLoader(true);
      const tierLimits = reduxState.UserDetails.tierDetails.allowedTransactionRequestTypes;
      const txnLimitDetails = _.find(tierLimits, { transactionRequestTypeCode: props.txnType });
      if (txnLimitDetails !== undefined) {
        const response = await API.API_Calls.ConsumerMng.getWalletConsumedLimit({
          walletId: reduxState.UserDetails.wallets[0].id,
          transactionId: txnLimitDetails.transactionRequestTypeId,
        });

        if (response.withError === false) {
          const topUp = [Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA, Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA, Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER];
          if (topUp.includes(props.txnType)) {
            setConsumedLimit(response.body.length ? response.body[0].incomingMonthlyConsumption : 0);
          } else {
            setConsumedLimit(response.body.length ? response.body[0].outgoingMonthlyConsumption : 0);
          }
          const groupDetails = _.find(reduxState.UserDetails.tierDetails.allowedTransactionGroups, { transactionGroupId: response.body[0].transactionGroupId });
          await returnedLimit();

          if (groupDetails !== undefined) {
            infoLimitsDetails.current = {
              groupInMaxLimit: groupDetails.incomingMonthlyLimit,
              groupOutMaxLimit: groupDetails.outgoingMonthlyLimit,
              walletInLimit: reduxState.UserDetails.tierDetails.incomingMonthlyLimit,
              walletOutLimit: reduxState.UserDetails.tierDetails.outgoingMonthlyLimit,
            };
          }
        } else {
          setConsumedLimit(0);
        }
      }
      setLoader(false);
    } catch (e) {
      Util.Functions.Logging(e, "info");
      setLoader(false);
    }
  };

  const setLimit = async (tierLimits) => {
    console.log("here is the array", tierLimits);
    const myArray = [Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA, Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER, Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA];
    let mapped = tierLimits.map(element => {
      return ({ ...element, icon: mappingIconToTransactionRequest(element.transactionRequestTypeCode) });
    });
    mapped = _.sortBy(mapped, [function(o) {
      return myArray.indexOf(o.transactionRequestTypeCode);
    }]);
    console.log(mapped);
    return mapped;
  };
  const mappingIconToTransactionRequest = (transactionType) => {
    switch (transactionType) {
      case"102":
        return "MADA";
      case "103":
        return "Mastercard";
      case "101":
        return "Visa";
      default:
        return "Visa";

    }

  };
  const returnedLimit = async () => {
    const topUp = ["101", "103", "102"];

    try {
      const [visaLimit, masterLimit, madaLimit] = await Promise.all([

        API.API_Calls.ConsumerMng.getWalletConsumedLimit({
          walletId: reduxState.UserDetails.wallets[0].id,
          transactionId: topUp[0],
        }),
        API.API_Calls.ConsumerMng.getWalletConsumedLimit({
          walletId: reduxState.UserDetails.wallets[0].id,
          transactionId: topUp[1],
        }),
        API.API_Calls.ConsumerMng.getWalletConsumedLimit({
          walletId: reduxState.UserDetails.wallets[0].id,
          transactionId: topUp[2],
        }),

      ]);
      if (visaLimit.withError === true ||
        masterLimit.withError === true ||
        madaLimit.withError === true) {
        close();
        return;
      }
      let visaResponse = { ...visaLimit.body[0], transactionRequestTypeCode: topUp[0] };
      let masterResponse = { ...masterLimit.body[0], transactionRequestTypeCode: topUp[1] };
      let madaResponse = { ...madaLimit.body[0], transactionRequestTypeCode: topUp[2] };
      console.log("here is first one ",visaResponse);
      console.log("here is second one ",masterResponse);
      const limit = await setLimit([visaResponse, masterResponse, madaResponse]);
      console.log(limit);
      setCards(limit);


    } catch (e) {
      console.log(e);
    }

  };


  /**
   * get transaction max limit based on transaction type
   * @returns {number|*|number}
   */
  const getTxnLimitMax = (array) => {
    const myArray = [Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA,
      Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER,
      Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA];
    const tierLimits = reduxState.UserDetails.tierDetails.allowedTransactionRequestTypes;
    //
    console.log(array);

    let creditLimits = myArray.map(element => {
      return (_.find(tierLimits, function(o) {
        return element === o.transactionRequestTypeCode;
      }));
    });
    console.log("here is creditLimits", creditLimits);
    const txnLimitDetails = _.filter(tierLimits, function(o) {
      return (myArray.includes(o.transactionRequestTypeCode));
    });
    const max = _.maxBy(txnLimitDetails, function(o) {
      return (o.maxTransactionAmountLimit);
    });
    if (txnLimitDetails === undefined) {
      setTxnMaxLimit(reduxState.UserDetails.availableBalance);
    } else {
      console.log("here is your max", max);
      setTxnMaxLimit(max.maxTransactionAmountLimit || 0);

    }
    setCreditCardLimits(creditLimits);
  };

  /**
   * called when we change the switch
   * @type {function(*=): void}
   */
  const onFeesChange = React.useCallback((value) => {
    setIncludeFeesFlag(value);
  }, []);


  const showLimitsInfoToggle = () => {
    setShowInfoLimit(!showInfoLimit);
  };


  const onSubmit = (values) => {
    if (amountToSend.current <= 0) {
      Util.Functions.ShakeAnimation(shakeAnimation);
      return Promise.resolve();
    }
    Keyboard.dismiss();
    const formattedAmt = Util.Functions.MoneyFormat(amountToSend.current);
    props.action(amountToSend.current, formattedAmt, {
      note: values.note,
      description: values.description,
      purposeOfTransfer: values.purposeOfTransfer || "001",
    });
    return Promise.resolve();
  };


  return (
    <View style={style.container}>
      <AppHeader headerText={props.headerTitle} leftIcon={{ icon: props.closeIcon, action: props.closeAction }}
                 rightIcon={[{ icon: "Info", fill: AppStyles.base_color_10, action: showLimitsInfoToggle }]} />
      <EnterAmount_AmountSection decimalFormatted={false}
                                 showAccountInfo={props.showAccountInfo}
                                 amountToSendRef={amountToSend}
                                 maxLimit={txnMaxLimit} txnType={props.txnType}
                                 shakeAnimation={shakeAnimation} consumedLimit={consumedLimit} />
      <Form onSubmit={onSubmit} initialValues={{}}
            validateSchema={Util.FormValidations.enterAmount(props.txnType)}>
        {
          ({ handleSubmit, isSubmitting }) => (
            <FormBody handleKeyboard={true}>
              <View style={{ flex: 1 }}>
                {
                  props.showAccountInfo &&
                  <View>
                    {/*<View style={style.row}>*/}
                    {/*    <Text size={4}>*/}
                    {/*        {t('topUp.remaining')}: {Util.Functions.MoneyFormat(txnMaxLimit - consumedLimit)}*/}
                    {/*    </Text>*/}
                    {/*    <Text size={4}>*/}
                    {/*        {t('topUp.max')}: {Util.Functions.MoneyFormat(txnMaxLimit)}*/}
                    {/*    </Text>*/}
                    {/*</View>*/}

                    {cards.length !== 0 ?
                      cards.map((element, index) => {
                        return (
                          <View style={style.rowWithIcon}>
                            <Icons name={element.icon} height={30} width={30} fill={"#071e74"} />
                            <View style={style.rowNoBorder}>
                              <Text size={4}>
                                {t("topUp.remaining")}: {Util.Functions.MoneyFormat(creditCardsLimit[index].maxTransactionAmountLimit - element.incomingMonthlyConsumption)}
                              </Text>
                              <Text size={4}>
                                {t("topUp.max")}: {Util.Functions.MoneyFormat(creditCardsLimit[index].maxTransactionAmountLimit)}
                              </Text>

                            </View>
                          </View>
                        );
                      }) : null}
                    <View style={style.row}>

                      <Text size={4} style={{}}>
                        {t("topUp.currentBalance")}
                      </Text>

                      <Amount
                        amount={Util.Functions.MoneyFormat(parseFloat(reduxState.UserDetails.availableBalance))}
                        amountStyle={{ fontSize: Util.Functions.FontSize(4) }}
                        currencyStyle={{ fontSize: Util.Functions.FontSize(0) }}
                        currency={"SAR"} />
                    </View>
                    {
                      props.showIncludeFeesToggle === true &&
                      <View style={style.row}>

                        <Text size={4} style={{}}>
                          {t("topUp.includeFees")}
                        </Text>
                        <Switcher value={includeFeesFlag} upperFunction={onFeesChange} />
                      </View>
                    }
                  </View>
                }
                {
                  props.message ?
                    <View style={{
                      borderRadius: 5,
                      backgroundColor: `rgba(${Util.Functions.HexToRgb(AppStyles.supporting_color_3)},0.2)`,
                      paddingVertical: 10,
                      paddingHorizontal: 5,
                    }}>
                      <Text size={4} weight={"regular"}
                            style={{
                              textAlign: "center",
                            }}>{props.message}</Text>
                    </View>
                    : null
                }
                {
                  [
                    Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
                    Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
                    Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_DYNAMIC_QR,
                    Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_STATIC_QR,
                    Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
                  ].indexOf(props.txnType) > -1 &&
                  <Field name={"purposeOfTransfer"} label={t("general.purposeOfTransfer")}
                         component={SelectInput} style={{ marginVertical: 10 }}
                         options={Util.Constants.PURPOSE_OF_TRANSFER} />
                }
                {
                  [
                    Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
                    Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
                    Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_DYNAMIC_QR,
                    Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_STATIC_QR,
                    Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
                    Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST,
                  ].indexOf(props.txnType) > -1 &&
                  <Field name={"description"} label={"Note"} placeholder={"Optional"}
                         component={InputField} />
                }
                <Button style={style.butt} label={t("general.submit")} action={handleSubmit}
                        disabled={isSubmitting || props.disableButton || loading} />
              </View>
            </FormBody>
          )
        }
      </Form>
      {
        showInfoLimit === true &&
        <EnterAmount_LimitInfo onClose={showLimitsInfoToggle} infoLimit={infoLimitsDetails.current} />
      }
    </View>
  );
};

Pages_EnterAmt.defaultProps = {
  headerTitle: "Top UP",
  currency: "SAR",
  showAccountInfo: true,
  closeIcon: "Back",
  decimalFormatted: false,
  disableButton: false,
};
export default Pages_EnterAmt;
