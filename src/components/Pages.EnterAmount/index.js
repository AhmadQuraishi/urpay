//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {Animated, Keyboard, View} from 'react-native';
import _ from 'lodash';
import {styles} from './style';
import API from '../../api';
import Text from '../Text';
import {AppHeader} from '../AppHeader';
import Button from '../ButtonV2';
import {Util} from 'urpay/utils';
import {Amount} from '../Amount';
import {useTranslation} from 'react-i18next';
import Switcher from '../inputFields/Switcher';
import {useDispatch, useSelector} from 'react-redux';
import InputField from '../inputFields/TextInputField';
import {Form} from '../Form';
import FormBody from '../FormBody';
import {SelectInput} from '../inputFields/SelectInput';
import {Field} from 'formik';
import {EnterAmount_AmountSection} from './amountSection';
import {EnterAmount_LimitInfo} from './limitInfo';
import {ActivityIndicator} from '../ActivityIndicator';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {EnterAmount_TermsAndConditions} from './termsAndConditions';

import {SetToast} from 'urpay/redux/redux.actions';
import {
  getUserAvailableBalance,
  getUserTierDetails,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

export type EnterAmountExtraFieldsType = {
  includeFees?: boolean,
  purposeOfTransfer?: string,
  note?: string,
  description?: string,
  promoCode?: string,
  senderIntendedUse?: string,
};
export type EnterAmountActionType = (
  enteredAmt: string,
  formatedAmt: string,
  extraFields: EnterAmountExtraFieldsType
) => void;
export type InfoLimitsType = {
  groupInMaxLimit: number,
  groupOutMaxLimit: number,
  walletInLimit: number,
  walletOutLimit: number,
};
type Props = {
  headerTitle: string,
  showAccountInfo?: boolean,
  txnType: string, //check constants
  currency: string,
  remaining: string,
  closeIcon: string,
  closeAction: () => void,
  decimalFormatted: boolean,
  showIncludeFeesToggle: boolean,
  //this is the currency for the second amount
  amount2Currency: string,
  //this is the exchange rate in case of some transaction types ex: moneygram
  exchangeRate: number,
  /*this will be used in case we need to show a message.
    ex:when we try to send a money for non URPay mobile
    * */
  message: string,
  action: (
    enteredAmt: string,
    formatedAmt: string,
    extraFields: EnterAmountExtraFieldsType
  ) => void,
  disableButton: boolean,
};

const Pages_EnterAmt = ({headerTitle = 'Top UP', currency = 'SAR', showAccountInfo = true, closeIcon = 'Back', decimalFormatted = false, disableButton = false, ...props}: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [monthlyLimit, setMonthlyLimit] = React.useState(0);
  const [cards, setCards] = React.useState(null);
  const userTierDetails = useSelector(getUserTierDetails);
  const userWallets = useSelector(getUserWallets);
  const userAvailableBalance = useSelector(getUserAvailableBalance);
  const [includeFeesFlag, setIncludeFeesFlag] = React.useState(null);
  const [loading, setLoader] = React.useState(false);
  const [consumedLimit, setConsumedLimit] = React.useState(0);
  const [txnMaxLimit, setTxnMaxLimit] = React.useState(0);
  const [showInfoLimit, setShowInfoLimit] = React.useState(false);
  const [isTermsOpen, setIsTermsOpen] = React.useState(false);
  //this will have the information about the transaction limit, will be used inside info modal
  const infoLimitsDetails = React.useRef<InfoLimitsType>({});
  const amountToSend = React.useRef(0);
  const amountToSend2 = React.useRef(0);
  const shakeAnimation = React.useRef(new Animated.Value(0)).current;
  const dispatch = useDispatch();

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
      let unitedInfo = {};
      setLoader(true);
      const tierLimits = userTierDetails.allowedTransactionRequestTypes;
      const txnLimitDetails = _.find(tierLimits, {
        transactionRequestTypeCode: props.txnType,
      });
      if (txnLimitDetails !== undefined) {
        const response = await API.API_Calls.ConsumerMng.getWalletConsumedLimit(
          {
            walletId: userWallets[0].id,
            transactionId: txnLimitDetails.transactionRequestTypeId,
          }
        );

        if (response.withError === false) {
          const groupDetails = _.find(
            userTierDetails.allowedTransactionGroups,
            {
              transactionGroupId: response.body[0].transactionGroupId,
            }
          );
          unitedInfo.groupDetails = groupDetails || {};
          unitedInfo.txnLimitDetails = txnLimitDetails || {};
          unitedInfo.limits = response.body[0] || 0;
          confSetter(unitedInfo);
          infoLimitsDetails.current = {
            groupInMaxLimit: groupDetails.incomingMonthlyLimit,
            groupOutMaxLimit: groupDetails.outgoingMonthlyLimit,
            walletInLimit: userTierDetails.incomingMonthlyLimit,
            walletOutLimit: userTierDetails.outgoingMonthlyLimit,
          };
        }
      } else {
        setTxnMaxLimit(userAvailableBalance);
        setConsumedLimit(0);
      }
      setLoader(false);
    } catch (e) {
      Util.Functions.Logging(e, 'error');
      dispatch(SetToast('cannot display limits ', 'danger'));
      setLoader(false);
    }
  };

  /**
   * get transaction max limit based on transaction type
   * @returns {number|*|number}
   */

  const isApplePay = (type) => {
    return type === Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_APPLEPAY;
  };

  const isTopUp = (type) => {
    return [
      Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_VISA,
      Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MASTER,
      Util.Constants.TRANSACTION_REQUEST_TYPES.CIN_CARD_MADA,
    ].includes(type);
  };

  const getTxnLimitMax = () => {
    let creditLimits = userTierDetails.allowedTransactionRequestTypes;
    creditLimits = _.filter(creditLimits, {
      transactionRequestTypeCode: props.txnType,
    });
    creditLimits = _.maxBy(creditLimits, function (o) {
      return o.maxTransactionAmountLimit;
    });

    setTxnMaxLimit(creditLimits.maxTransactionAmountLimit);
  };

  const confSetter = (response) => {
    if (isApplePay(props.txnType) || isTopUp(props.txnType)) {
      TopUpConsumedSetter(response);
      TopUpMonthlyLimit(response);
    } else {
      PaymentConsumedSetter(response);
      PaymentMonthlyLimit(response);
    }
  };

  const PaymentMonthlyLimit = (paymentObject) => {
    setMonthlyLimit(paymentObject.groupDetails.outgoingMonthlyLimit);
  };
  const TopUpMonthlyLimit = (paymentObject) => {
    setMonthlyLimit(paymentObject.groupDetails.incomingMonthlyLimit);
  };

  const TopUpConsumedSetter = (paymentObject) => {
    setConsumedLimit(paymentObject.limits.incomingMonthlyConsumption);
  };

  const PaymentConsumedSetter = (paymentObject) => {
    setConsumedLimit(paymentObject.limits.outgoingMonthlyConsumption);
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

  const toggleTermsAndConditions = () => {
    setIsTermsOpen(!isTermsOpen);
  };

  const mandatoryValidation = (value) => {
    if (!value || !value?.trim()) {
      return 'This field is mandatory';
    }
  };

  const onSubmit = (values) => {
    if (amountToSend.current <= 0) {
      Util.Functions.ShakeAnimation(shakeAnimation);
      return Promise.resolve();
    }
    Keyboard.dismiss();

    const formattedAmt = Util.Functions.MoneyFormat(amountToSend.current);
    props.action(amountToSend.current, formattedAmt, {
      ...values,
      purposeOfTransfer: values.purposeOfTransfer || '001',
    });
    return Promise.resolve();
  };

  return (
    <View
      {...getTestId('View.217d061a-e38f-467b-9eb7-8de56296dd09')}
      style={style.container}>
      <AppHeader
        headerText={headerTitle}
        leftIcon={{icon: closeIcon, action: props.closeAction}}
        rightIcon={[
          {
            icon: 'Info',
            fill: AppStylesV2.background_light,
            action: showLimitsInfoToggle,
          },
        ]}
      />
      <EnterAmount_AmountSection
        {...getTestId(
          'EnterAmount_AmountSection.9ce85cb4-b05d-4ba7-bed7-8cc994864ae0'
        )}
        decimalFormatted={false}
        showAccountInfo={showAccountInfo}
        amountToSendRef={amountToSend}
        amountToSend2Ref={amountToSend2}
        amount2Currency={props.amount2Currency || 'USD'}
        exchangeRate={props.exchangeRate}
        maxLimit={txnMaxLimit}
        txnType={props.txnType}
        shakeAnimation={shakeAnimation}
        consumedLimit={0}
      />
      <Form
        {...getTestId('Form.6b6815b1-7ba8-481d-af30-0e124a53fdcd')}
        onSubmit={onSubmit}
        initialValues={{}}
        validateSchema={Util.FormValidations.enterAmount(props.txnType)}>
        {({handleSubmit, isSubmitting, values, setFieldValue}) => {
          return (
            <FormBody
              {...getTestId('FormBody.bf57c159-c7eb-4057-b73d-7bb3fe64e6dd')}
              handleKeyboard={true}
              withHeaderOffset={true}
              handlebackgroundColor={true}>
              <View
                {...getTestId('View.fb35a0f8-d7fb-42a4-b990-29816cad8072')}
                style={{flex: 1}}>
                {showAccountInfo && (
                  <View
                    {...getTestId('View.a3b5fbc0-35af-46c9-8ad9-e102dff25869')}>
                    {loading === true ? (
                      <View
                        {...getTestId(
                          'View.e405c201-4f48-43f1-b3fc-e013484eea3d'
                        )}
                        style={{
                          flex: 1,
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <ActivityIndicator
                          {...getTestId(
                            'ActivityIndicator.13b6496f-1bd8-4746-901a-aed36babf0a8'
                          )}
                          size={'large'}
                        />
                      </View>
                    ) : (
                      <View
                        {...getTestId(
                          'View.08656147-372a-498b-b9c7-abbdca7bfb61'
                        )}
                        style={{flex: 1}}>
                        <View
                          {...getTestId(
                            'View.72a7fffc-cfe4-429a-be82-6a2834ead7c2'
                          )}
                          style={style.row}>
                          <View
                            {...getTestId(
                              'View.d00068a3-0302-45b3-ad84-c8cfc27c5394'
                            )}
                            style={style.rowWithIcon}>
                            <Text
                              {...getTestId(
                                'Text.69f9e736-98b0-4e15-aabb-07e9d5b78493'
                              )}
                              style={{textAlign: 'left'}}
                              size={4}>
                              {t('topUp.transactionLimit')}
                            </Text>
                            <Text
                              {...getTestId(
                                'Text.37e84ddb-34b3-43a6-996a-94ded554626b'
                              )}
                              size={4}
                              weight={'bold'}
                              style={{textAlign: 'left'}}>
                              {Util.Functions.MoneyFormat(txnMaxLimit)}
                            </Text>
                          </View>
                          <View
                            {...getTestId(
                              'View.146b67d0-3533-44e1-aa26-86de0beaf89b'
                            )}
                            style={style.rowWithIcon}>
                            <Text
                              {...getTestId(
                                'Text.8050609c-3c55-4422-8cfc-f159a429f27b'
                              )}
                              style={{textAlign: 'right'}}
                              size={4}>
                              {t('topUp.remainingThisMonth')}
                            </Text>
                            <Text
                              {...getTestId(
                                'Text.ef5634c5-9751-4a2d-a379-1e8491bba30c'
                              )}
                              weight={'bold'}
                              style={{textAlign: 'right'}}
                              size={4}>
                              {monthlyLimit === -1
                                ? 'Unlimited'
                                : Util.Functions.MoneyFormat(
                                    monthlyLimit - consumedLimit
                                  )}
                            </Text>
                          </View>
                        </View>

                        {[
                          Util.Constants.TRANSACTION_REQUEST_TYPES
                            .PAY_MONEY_GRAM,
                        ].indexOf(props.txnType) > -1 && (
                          <View
                            {...getTestId(
                              'View.9b1d7ba5-3c85-417b-a178-396ded4a51ea'
                            )}
                            style={style.row}>
                            <Text
                              {...getTestId(
                                'Text.443ef917-09fb-412c-a2bc-d28051cd4d86'
                              )}
                              size={4}
                              style={{}}>
                              {t('moneyGram.exchangeRate')}
                            </Text>
                            <View
                              {...getTestId(
                                'View.c0222425-3e04-4f2c-a8d8-16caa51e7a04'
                              )}
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                              }}>
                              <Amount
                                {...getTestId(
                                  'Amount.c370e6d1-cbe1-451e-be54-5b6e47149e26'
                                )}
                                amount={Util.Functions.MoneyFormat(
                                  parseFloat(1)
                                )}
                                amountStyle={{
                                  fontSize: Util.Functions.FontSize(4),
                                }}
                                currencyStyle={{
                                  fontSize: Util.Functions.FontSize(0),
                                }}
                                currency={Util.Constants.CURRENCIES_LIST.SAR}
                                isNumberBold={false}
                              />
                              <Text
                                {...getTestId(
                                  'Text.6b72e793-0b9b-4011-a2c9-1fa3eb06469d'
                                )}
                                size={5}>
                                {' '}
                                ={' '}
                              </Text>
                              <Amount
                                {...getTestId(
                                  'Amount.e191cb77-bbc7-4e35-8e94-2f90141bb79f'
                                )}
                                amount={Util.Functions.MoneyFormat(
                                  parseFloat(props.exchangeRate)
                                )}
                                amountStyle={{
                                  fontSize: Util.Functions.FontSize(4),
                                }}
                                currencyStyle={{
                                  fontSize: Util.Functions.FontSize(0),
                                }}
                                currency={props.amount2Currency}
                                isNumberBold={false}
                              />
                            </View>
                          </View>
                        )}
                        <View
                          {...getTestId(
                            'View.6690f1b3-56d3-4f95-a201-ea2774e94422'
                          )}
                          style={style.row}>
                          <Text
                            {...getTestId(
                              'Text.002001a1-a2bd-4809-8d51-eb097ee0899e'
                            )}
                            size={4}
                            style={{}}>
                            {t('topUp.currentBalance')}
                          </Text>

                          <Amount
                            {...getTestId(
                              'Amount.4dd8c717-3314-42e3-9902-dfc42643d8c5'
                            )}
                            amount={Util.Functions.MoneyFormat(
                              parseFloat(userAvailableBalance)
                            )}
                            amountStyle={{
                              fontSize: Util.Functions.FontSize(4),
                            }}
                            currencyStyle={{
                              fontSize: Util.Functions.FontSize(0),
                            }}
                            currency={'SAR'}
                          />
                        </View>
                      </View>
                    )}
                    {props.showIncludeFeesToggle === true && (
                      <View
                        {...getTestId(
                          'View.b468205c-ddf9-4833-bd81-a514913da938'
                        )}
                        style={style.row}>
                        <Text
                          {...getTestId(
                            'Text.761ce392-d3e0-4480-9b3d-28c3767090a9'
                          )}
                          size={4}
                          style={{}}>
                          {t('topUp.includeFees')}
                        </Text>
                        <Switcher
                          {...getTestId(
                            'Switcher.cd143ea7-fdb7-4b36-8f3c-4c3943d9df40'
                          )}
                          value={includeFeesFlag}
                          upperFunction={onFeesChange}
                        />
                      </View>
                    )}
                  </View>
                )}
                {props.message ? (
                  <View
                    {...getTestId('View.58fc914a-b7bf-4458-a843-d1b71ae528b0')}
                    style={{
                      borderRadius: 5,
                      backgroundColor: `rgba(${Util.Functions.HexToRgb(
                        AppStylesV2.primary_turquoise_500
                      )},0.2)`,
                      paddingVertical: 10,
                      paddingHorizontal: 5,
                    }}>
                    <Text
                      {...getTestId(
                        'Text.1dc2bfb5-5d11-4442-8068-fbd804f4732c'
                      )}
                      size={4}
                      weight={'regular'}
                      style={{
                        textAlign: 'center',
                      }}>
                      {props.message}
                    </Text>
                  </View>
                ) : null}
                {[
                  Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_DYNAMIC_QR,
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_STATIC_QR,
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
                ].indexOf(props.txnType) > -1 && (
                  <Field
                    {...getTestId('Field.d6f24823-c8da-42e3-8c41-bf5e631941c3')}
                    name={'purposeOfTransfer'}
                    label={t('general.purposeOfTransfer')}
                    component={SelectInput}
                    style={{marginVertical: 10}}
                    options={Util.Constants.PURPOSE_OF_TRANSFER}
                  />
                )}
                {props.txnType ===
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM && (
                  <Field
                    {...getTestId('Field.16272d72-562e-4e33-8ae3-31eeee0eaea1')}
                    name={'purposeOfTransfer'}
                    label={t('general.purposeOfTransfer')}
                    placeholder={t('general.pleaseEnter')}
                    validate={mandatoryValidation}
                    component={SelectInput}
                    style={{marginVertical: 10}}
                    options={Util.Constants.MONEY_GRAM_PURPOSE_OF_TRANSFER}
                  />
                )}
                {props.txnType ===
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM && (
                  <Field
                    {...getTestId('Field.0f7f515b-5fc5-4706-bd33-ace56b45ad53')}
                    name={'senderIntendedUse'}
                    label={t('moneyGram.reason')}
                    placeholder={t('general.pleaseEnter')}
                    validate={mandatoryValidation}
                    component={SelectInput}
                    style={{marginVertical: 10}}
                    options={Util.Constants.MONEY_GRAM_INTENDED_USE}
                  />
                )}
                {[
                  Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_WALLET,
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_DYNAMIC_QR,
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_STATIC_QR,
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
                  Util.Constants.TRANSACTION_REQUEST_TYPES
                    .CONSUMER_MONEY_REQUEST,
                ].indexOf(props.txnType) > -1 && (
                  <Field
                    {...getTestId('Field.d2525cc4-a4ec-4f0d-9e5b-face65e08424')}
                    name={'description'}
                    label={t('moneyGram.note')}
                    placeholder={t('moneyGram.optional')}
                    component={InputField}
                  />
                )}
                {props.txnType ===
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM && (
                  <Field
                    {...getTestId('Field.df5e7b09-17c0-40f6-87e1-f3e1088cf97f')}
                    name={'promoCode'}
                    label={t('moneyGram.promoCode')}
                    placeholder={t('moneyGram.optional')}
                    component={InputField}
                  />
                )}
                {props.txnType ===
                  Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM && (
                  <View
                    {...getTestId('View.4d54651b-deff-4aaa-917b-d8dcf93b956d')}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginTop: 20,
                    }}>
                    <Field
                      {...getTestId(
                        'Field.56552cbb-e9ce-4f23-81c6-7d13d019ee0a'
                      )}
                      name={'termsAndConditions'}
                      component={Switcher}
                    />
                    <View
                      {...getTestId(
                        'View.c574ac62-1039-45d6-917d-2f2edfecdf31'
                      )}
                      style={{flexDirection: 'row', alignItems: 'center'}}>
                      <Text
                        {...getTestId(
                          'Text.41813b89-d76a-43a7-bdae-09921c2582e3'
                        )}
                        size={4}
                        weight={'light'}
                        style={{marginLeft: 10}}>
                        {t('moneyGram.agree')}
                      </Text>
                      <TouchableOpacity
                        {...getTestId(
                          'TouchableOpacity.aeff3f9e-8008-4def-98fd-1caaff35ef3e'
                        )}
                        style={{marginLeft: 2}}
                        onPress={toggleTermsAndConditions}>
                        <Text
                          {...getTestId(
                            'Text.b59f7d8a-6abe-4996-bd2b-fe48dd32cdd2'
                          )}
                          size={4}
                          weight={'bold'}
                          style={{color: AppStylesV2.content_action}}>
                          {t('moneyGram.termsAndConditions')}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
                {
                  <EnterAmount_TermsAndConditions
                    {...getTestId(
                      'EnterAmount_TermsAndConditions.531b0270-f1a1-41e6-ae55-44f353ea7f82'
                    )}
                    show={isTermsOpen}
                    setValue={setFieldValue}
                    close={toggleTermsAndConditions}
                  />
                }
                <Button
                  style={style.butt}
                  label={t('general.submit')}
                  action={handleSubmit}
                  disabled={
                    isSubmitting ||
                    disableButton ||
                    loading ||
                    (props.txnType ===
                      Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM &&
                      values.termsAndConditions !== 'true')
                  }
                />
              </View>
            </FormBody>
          );
        }}
      </Form>
      {showInfoLimit === true && (
        <EnterAmount_LimitInfo
          {...getTestId(
            'EnterAmount_LimitInfo.84c9f9b7-23a4-474d-8457-1f98358b64a1'
          )}
          onClose={showLimitsInfoToggle}
          infoLimit={infoLimitsDetails.current}
        />
      )}
    </View>
  );
};
export default Pages_EnterAmt;
