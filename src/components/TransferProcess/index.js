// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useRef} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {Loader} from '../Loader';
import {Util} from 'urpay/utils';
import {TransferProcess_Confirmation} from './confirmation';
import {TransferProcess_Passcode} from './passcode';
import {TransferProcess_SuccessPage} from './successPage';

import {TransferProcess_EnterAmt} from './enterAmt';
import {useTranslation} from 'react-i18next';
import {SliderModalV2} from '../SliderModalV2/sliderModalV2';
import OTP from '../OTP';
import {SendMoneyToURPayIVRModal} from '../../container/sendMoney/sendMoneyToURPayIVRModal';

import type {GetBeneficiaryDetailsResType} from '../../api/beneficiaries.types';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';
import {
  getLoginStatus,
  getUserAvailableBalance,
  getUserConsumerId,
  getUserMobile,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import InsufficientBalanceModal from '../InsufficientBalanceModal';
import AppContext from 'urpay/utils/AppContext';

export type CardTransferSubmittedValue = {
  type: 'load' | 'unload' | 'exchange',
  amt: string,
  exchangeAmount: string,
  exchangeRate: string,
  vpan: string,
  maskedVpan: string,
  from: {
    currency: string,
    currencyCode: string,
    balance: string,
    isWallet: boolean,
  },
  to: {
    currency: string,
    currencyCode: string,
    balance: string,
    isWallet: boolean,
  },
};

export type TransferProcessType =
  | 'toWallet'
  | 'toMobile'
  | 'toMerchant'
  | 'toBeneficiary'
  | 'internationalBenef'
  | 'requestMoney'
  | 'splitBill'
  | 'bulkRequest'
  | 'betweenCards'
  | 'cardReplacement'
  | 'cardRenewal';

export type CardDetailsStateType = {
  id: string, //this will contain the account number
  cardProduct: string,
  cardType: string,
  applicationAddress: {city: string, addressRole: string} | {},
  embossingName: string,
  userId: string,
  walletNumber: string,
};

type TransferProcessSendToType =
  | string
  | CardTransferSubmittedValue
  | CardDetailsStateType
  | GetBeneficiaryDetailsResType
  //IBAN - Beneficiary
  | {
      id: string,
      iban: string,
      fullName: string,
      relationShip: string,
      bankCode: string,
      bankName: string,
      type: string,
    }
  //wallet to wallet, split bill, request money
  | {
      merchantName?: string,
      txnAmt: {value: number, currency: string},
      billRef?: string,
      note: string,
      purpose: string,
      contactsList: {
        mobile: string,
        amt: number,
        currency: string,
        nationality: string,
      }[],
    };

export type TransferProcessPropsType = {
  transferType: TransferProcessType,
  /*
                    terminalId in case of merchant
                    consumer wallet id in case of wallet
                    mobile number in case of toMobile
                     */
  sendTo: TransferProcessSendToType,
  amount: number | null,
  close: (isFinished: boolean) => void, //used to know if the process is finished successfully
  qrType: 'dynamic' | 'static',
};

type TxnDetailsType = {
  txnAmt: number,
  txnCurrency?: string,
  discount?: string,
  sendAmt?: string,
  vatAmt: number,
  feeAmt: number,
  total: number,
  foreignCurrency: string,
  estimatedAmount?: boolean,
  moneyGramBodyDetails: ValidateMoneyGramTransferResType,
  contactsList?: {
    mobile: string,
    amt: number,
    currency: string,
    nationality: string,
  }[],
};
export type TransferProcessContextTypes = {
  amt: ?number,
  setLoader: (status: boolean) => void,
  txnDetails: TxnDetailsType,
  sendToDetails: {
    value1: string,
    value2: string,
    value3: string,
    value4: string,
    value5: string,
    value6: string,
  },
  sendFromDetails: {value1: string, value2: string},
  notURPayCustomer: boolean,
  moneyGramDetails: GetBeneficiaryDetailsResType,
};

export const TransferProcessContext = React.createContext(null);
export const TransferProcess = (props: TransferProcessPropsType): any => {
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const userMobile = useSelector(getUserMobile);
  const userConsumerId = useSelector(getUserConsumerId);
  const userWallets = useSelector(getUserWallets);
  const userAvailableBalance = useSelector(getUserAvailableBalance);
  const LoginStatus = useSelector(getLoginStatus);

  //set txn details after the validate. this state will be shared on all components.(context)
  const [txnDetails, setTxnDetails] = React.useState<TxnDetailsType>(null);

  //used to show confirmation page after the amount entered.
  const [enteredAmount, setEnteredAmount] = React.useState(props.amount);

  //used to show enter amount component
  const [showEnterAmount, setShowEnterAmount] = React.useState(false);

  //show loader while we calling txn API. it will block the screen
  const [submitting, setSubmitting] = React.useState(false);

  //used to show the passcode in case it require the user to enter the passcode.
  //ex: doing txn before login
  const [showPasscode, setShowPasscode] = React.useState(false);

  //Used to show success message after success transaction
  const [showSuccess, setShowSuccess] = React.useState(false);

  //will be set if consumer profile not found to show a message that we are going to send a message to the user
  const [userNotFound, setUserNotFound] = React.useState(false);

  //This will be used in case of scanning consumer QR
  const [sendToDetails, setSendToDetails] = React.useState<{
    value1: string,
    value2: string,
    value3?: string,
    value4?: string,
  }>(null);

  const [sendFromDetails, setSendFromDetails] = React.useState<{
    value1: string,
    value2: string,
  }>(null);

  //this will have all extra fields in enter amount page. ex: purpose of transfer
  const enterAmtScreenDetails = React.useRef<EnterAmountExtraFieldsType>(null);

  //this ref is passed to confirmation modal so we can close modal from here
  const confirmModalRef = React.useRef();

  //used to store transaction id
  const resultTxnId = React.useRef<string>(null);
  const [isSubmittingOTP, setIsSubmittingOTP] = React.useState(false);
  const lastFourDigit = userMobile?.substr(userMobile?.length - 4);
  const modalRef = React.useRef(null);
  const otpRef = React.useRef(null);
  const IVRRef = useRef();
  const insufficientBalancemodalRef = useRef();

  React.useEffect(() => {
    initialCheck();
  }, []);
  const IVROpen = () => {
    IVRRef.current.open();
  };

  const initialCheck = async () => {
    if (props.amount !== null) {
      //amount sent from the parent - ex: Dynamic QR code
      setEnteredAmount(props.amount);
      if (props.transferType === 'toMerchant') {
        await getMerchantDisplayView();
      } else if (props.transferType === 'splitBill') {
        //do nothing
        setSendToDetails({
          value1: props.sendTo.merchantName,
          value2: `${Util.Functions.MoneyFormat(props.sendTo.txnAmt.value)} ${
            props.sendTo.txnAmt.currency
          }`,
        });
      } else if (props.transferType === 'bulkRequest') {
        //do nothing
        setSendToDetails();
      } else if (props.transferType === 'betweenCards') {
        if (props.sendTo.to.isWallet) {
          setSendToDetails({
            value1: 'Account',
            value2: `${Util.Functions.MoneyFormat(userAvailableBalance)} SAR`,
          });
        } else {
          setSendToDetails({
            value1: `Card ${props.sendTo.maskedVpan}`,
            value2: `${Util.Functions.MoneyFormat(props.sendTo.to.balance)} ${
              props.sendTo.to.currency
            }`,
          });
        }
        if (props.sendTo.from.isWallet === false) {
          setSendFromDetails({
            value1: `Card ${props.sendTo.maskedVpan}`,
            value2: `${Util.Functions.MoneyFormat(props.sendTo.from.balance)} ${
              props.sendTo.from.currency
            }`,
          });
        }
      } else if (props.transferType === 'cardReplacement' || 'cardRenewal') {
        setSendToDetails({
          value1:
            props.transferType === 'cardReplacement'
              ? 'Card Replacement'
              : 'Card Renewal',

          //  value3: props.sendTo.embossingName,
        });
      } else {
        await getConsumerDisplayView();
      }
      validateTxn(props.amount);
    } else {
      setShowEnterAmount(true);
      if (props.transferType === 'toMerchant') {
        await getMerchantDisplayView();
      } else if (
        ['internationalBenef', 'toBeneficiary'].indexOf(props.transferType) > -1
      ) {
        if (props.sendTo.type === API.CONSTANTS.BENEFICIARIES_TYPE.LOCAL) {
          setSendToDetails({
            value1: props.sendTo.fullName,
            value2: 'Bank Account',
            value3: props.sendTo.bankName,
            value4: props.sendTo.iban,
          });
        } else {
          //full name (first + last)
          //delivery method.
          //to be shown
          setSendToDetails({
            value1: `${props.sendTo.firstName} ${props.sendTo.lastName}`,
            value2: Util.Functions.GetDeliveryOptionLabelValue(
              props.sendTo?.countryCode,
              props.sendTo?.deliveryOption,
              'MoneyGram'
            ),
            value3:
              props.sendTo.deliveryOption === 'BANK_DEPOSIT'
                ? 'Account Number'
                : undefined,
            value4: props.sendTo.iban,
            value5:
              props.sendTo.deliveryOption === 'BANK_DEPOSIT'
                ? props.sendTo.bankName
                : undefined,
            value6:
              props.sendTo.deliveryOption === 'BANK_DEPOSIT'
                ? props.sendTo.agentId
                : undefined,
          });
        }
      } else {
        await getConsumerDisplayView();
      }
    }

    setTimeout(() => {
      dispatch(SetIsTabsShowing(false));
    }, 1000);
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  };

  const setLoaderStatus = React.useCallback((status: boolean) => {
    setSubmitting(status);
  }, []);

  const onMoneyEntered = (enteredValue, formattedAmt, extraDetails) => {
    if (
      Util.Functions.MoneyFormatRemove(formattedAmt) > userAvailableBalance ||
      props.amount > userAvailableBalance
    ) {
      insufficientBalancemodalRef?.current?.open('top');
      return;
    }

    return new Promise((resolve) => {
      resolve();
      enterAmtScreenDetails.current = extraDetails;
      const amount = Util.Functions.MoneyFormatRemove(formattedAmt);
      setEnteredAmount(amount);
      validateTxn(amount);
      resolve();
    });
  };

  const closePasscode = React.useCallback((closeUsingRef: boolean) => {
    setShowPasscode(false);
  }, []);

  const closeConfirmModal = React.useCallback(() => {
    /*check if we got the amount from QR(dynamic QR) if yes, and the user trying to close the confirmation modal
                                        we have to call parent close to enable the qr code reading again.
                                        if we got amountDetails === null that means we have to open the enter amount module and then the confirmation module.
                                        so if the user close the confirmation module we are still in enter amount page so we don't need to enable the qr code reading again.
                                        */
    if (showEnterAmount === false) {
      props.close();
    } else {
      setEnteredAmount(null);
    }
  }, [enteredAmount]);

  /**
   * Get consumer details (img & name)
   * @param walletNum
   * @returns {Promise<void>}
   */
  const getConsumerDisplayView = async () => {
    try {
      let response;
      if (props.transferType === 'toWallet') {
        response =
          await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
            walletNum: props.sendTo,
          });
      } else {
        response =
          await API.API_Calls.ConsumerMng.getConsumerProfileDisplayDetails({
            mobile: props.sendTo,
          });
      }
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setUserNotFound(true);
        setSendToDetails({
          value1: props.sendTo,
          value2: '---',
        });
        return;
      } else {
        setSendToDetails({
          value1:
            i18n.language === 'ar'
              ? response.body.name?.ar
              : response.body.name?.en,
          value2: props.sendTo,
        });
      }
    } catch (e) {
      if (['E430037', 'E430038'].indexOf(e.errorCode) > -1) {
        setSendToDetails({
          value1: props.sendTo,
          value2: '---',
        });
        setUserNotFound(true);
      } else if (['E200986'].indexOf(e.errorCode) > -1) {
        //handle scan qr code from outside, user not logged in
        setSendToDetails({
          value1: props.sendTo,
          value2: '---',
        });
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    }
  };

  /**
   * Used to get merchant details. merchant name & branch name
   * @param merchantId
   * @returns {Promise<void>}
   */
  const getMerchantDisplayView = async () => {
    try {
      const response = await API.API_Calls.WalletManage.getTerminalDisplay({
        terminalId: props.sendTo,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        if (i18n.language === 'ar') {
          setSendToDetails({
            value1: response.body.merchantName.ar,
            value2: response.body.terminalName.ar,
          });
        } else {
          setSendToDetails({
            value1: response.body.merchantName.en,
            value2: response.body.terminalName.en,
          });
        }
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  /**
   * validate transaction and get the fees
   * @param amount
   * @returns {Promise<void>}
   */
  const validateTxn = async (amount: number | string) => {
    const consumerId = `${AppContext.get(
      Util.Constants.ASYNC_STORAGE_KEYS.CONSUMER_ID,
      true
    )}`;

    Util.Functions.LayoutAnimation();
    if (props.transferType === 'toMerchant') {
      try {
        const response =
          await API.API_Calls.Transfers.walletToMerchantValidation({
            amt: parseFloat(amount),
            consumerId: consumerId,
            currency: 'SAR',
            paymentType:
              Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR,
            targetTerminalId: props.sendTo,
            qrType:
              props.qrType === 'static'
                ? API.CONSTANTS.WALLET_TO_MERCHANT_VALIDATE_QR_TYPE.STATIC
                : API.CONSTANTS.WALLET_TO_MERCHANT_VALIDATE_QR_TYPE.DYNAMIC,
          });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        const txnAmt = amount;
        const txnVat = response.body[0].vatAmt.value;
        const feeCategory = response.body[0].category;
        const feePercentage = response.body[0].percentage;
        const txnFee = response.body[0].feeAmt.value;
        //get total and correct fee amount
        const calculation = Util.Functions.CalculateFees({
          category: feeCategory,
          percentage: feePercentage,
          txnAmt: txnAmt,
          vatAmt: txnVat,
          feeAmt: txnFee,
        });

        setTxnDetails({
          txnAmt: txnAmt,
          vatAmt: txnVat,
          feeAmt: calculation.fee,
          total: calculation.total,
        });
      } catch (e) {
        confirmModalRef.current.onClose();
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } else if (props.transferType === 'toWallet') {
      try {
        const response = await API.API_Calls.Transfers.walletToWalletValidation(
          {
            amt: parseFloat(amount),
            consumerId: consumerId,
            currency: 'SAR',
            paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY,
            sourceWalletNum: userWallets[0].id,
            targetWalletNum: props.sendTo,
          }
        );

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        const txnAmt = amount;
        const txnVat = response.body[0].vatAmt.value;
        const feeCategory = response.body[0].category;
        const feePercentage = response.body[0].percentage;
        const txnFee = response.body[0].feeAmt.value;
        //get total and correct fee amount
        const calculation = Util.Functions.CalculateFees({
          category: feeCategory,
          percentage: feePercentage,
          txnAmt: txnAmt,
          vatAmt: txnVat,
          feeAmt: txnFee,
        });

        setTxnDetails({
          txnAmt: txnAmt,
          vatAmt: txnVat,
          feeAmt: calculation.fee,
          total: calculation.total,
        });
      } catch (e) {
        confirmModalRef.current.onClose();
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } else if (props.transferType === 'requestMoney') {
      try {
        const response = await API.API_Calls.MoneyRequest.moneyRequestValidate({
          amount: parseFloat(amount),
          receiverMobileNumber: props.sendTo,
          requesterMobileNumber: userMobile,
          requesterWalletNumber: userWallets[0].id,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        const txnAmt = amount;
        const txnVat = response.body.fees[0].vatAmount.value;
        const feeCategory = response.body.fees[0].category;
        const feePercentage = response.body.fees[0].percentage;
        const txnFee = response.body.fees[0].feeAmount.value;
        //get total and correct fee amount
        const calculation = Util.Functions.CalculateFees({
          category: feeCategory,
          percentage: feePercentage,
          txnAmt: txnAmt,
          vatAmt: txnVat,
          feeAmt: txnFee,
        });

        setTxnDetails({
          txnAmt: txnAmt,
          vatAmt: txnVat,
          feeAmt: calculation.fee,
          total: calculation.total,
        });
      } catch (e) {
        confirmModalRef.current.onClose();
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } else if (props.transferType === 'toBeneficiary') {
      try {
        const response = await API.API_Calls.Transfers.walletToBankValidation({
          amount: parseFloat(amount),
          currency: 'SAR',
          sourceWalletNumber: userWallets[0].id,
          targetAdhocBeneficiaryFullName: props.sendTo.fullName,
          targetAdhocBeneficiaryIBAN: props.sendTo.iban,
          transactionRequestType:
            Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        const txnAmt = amount;
        const txnVat = response.body[0].vatAmt.value;
        const feeCategory = response.body[0].feeCategory;
        const feePercentage = response.body[0].percentage;
        const txnFee = response.body[0].feeAmt.value;
        //get total and correct fee amount
        const calculation = Util.Functions.CalculateFees({
          category: feeCategory,
          percentage: feePercentage,
          txnAmt: txnAmt,
          vatAmt: txnVat,
          feeAmt: txnFee,
        });

        setTxnDetails({
          txnAmt: txnAmt,
          vatAmt: txnVat,
          feeAmt: calculation.fee,
          total: calculation.total,
        });
      } catch (e) {
        confirmModalRef.current.onClose();
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } else if (props.transferType === 'internationalBenef') {
      try {
        const responseAML =
          await API.API_Calls.MoneyGram.excuteAMLTrnasactionCheck({
            transactionType:
              Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
            sendAmount: parseFloat(amount),
            sendCurrency: Util.Constants.CURRENCIES_LIST.SAR,
            senderInfo: {
              walletNumber: userWallets[0].id,
            },
            receiverInfo: {
              benificaryId: props.sendTo.id,
              nickname: props.sendTo.nickName,
              firstNameMG: props.sendTo.firstName,
              lastNameMG: props.sendTo.lastName,

              nameInLocalTransfer:
                props.sendTo.firstName + ' ' + props.sendTo.lastName,

              mobileNumber: `+${props.sendTo.receiverPhoneCountryCode}${props.sendTo.mobile}`,
              country: props.sendTo.countryCode,
              currency: props.sendTo.currency,
            },
          });
        if (responseAML?.withError === true) {
          dispatch(
            SetToast(API.getErrorMessage(responseAML.errorCode), 'danger')
          );
          return;
        } else if (responseAML.body.amlTransactionCheckStatus === 'Passed') {
          const response =
            await API.API_Calls.MoneyGram.validateMoneyGramTransfer({
              beneficiaryId: props.sendTo.id,
              sourceWalletNumber: userWallets[0].id,
              sourceConsumerId: userConsumerId,
              deliveryOption: props.sendTo.deliveryOption,
              sendAmount: parseFloat(amount),
              sendCurrency: 'SAR',
              promoCode: enterAmtScreenDetails.current.promoCode,
              senderIntendedUseOfMGIServices:
                enterAmtScreenDetails.current.senderIntendedUse,
              transactionRequestType:
                Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MONEY_GRAM,
              receiveCountry: props.sendTo.countryCode,
              receiveCurrency: props.sendTo.currency,
              receiverFirstName: props.sendTo.firstName,
              receiverLastName: props.sendTo.lastName,
              receiverPhoneCountryCode: props.sendTo.receiverPhoneCountryCode,
              receiverPhoneNumber: props.sendTo.mobile,
              purposeOfTransaction:
                enterAmtScreenDetails.current.purposeOfTransfer,
              accountNumber: props.sendTo.iban,
              receiveAgentID: props.sendTo.agentId,
              amlTransactionCheckId: responseAML.body.amlTransactionCheckId,
              receiverDynamicFields: {
                keyValuePair: props.sendTo.dynamicFields.map((x) => {
                  if (x.BANKNAME) {
                    const bankName = x.BANKNAME.split('-')[0];
                    return {BANKNAME: bankName};
                  } else {
                    return x;
                  }
                }),
              },
            });
          if (response?.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            return;
          }
          API.setHeaderData({moneygramSignature: response.body.token});
          setTxnDetails({
            txnAmt: response.body.feeInfo.validReceiveAmount
              ? response.body.feeInfo.validReceiveAmount
              : response.body.feeInfo.receiveAmounts.totalReceiveAmount,
            txnCurrency: response.body.feeInfo.validReceiveCurrency
              ? response.body.feeInfo.validReceiveCurrency
              : response.body.feeInfo.receiveAmounts.payoutCurrency,
            vatAmt: response.body.feeInfo.totalVatAmount,
            feeAmt: response.body.feeInfo.sendAmounts.totalSendFees,
            total: response.body.feeInfo.sendAmounts.totalAmountToCollect,
            discount: response.body.feeInfo.sendAmounts.totalDiscountAmount,
            sendAmt: response.body.feeInfo.sendAmounts.sendAmount,
            moneyGramBodyDetails: response.body.executeBody,
            estimatedAmount:
              response.body.feeInfo.estimatedReceiveAmount !== undefined,
          });
        } else if (responseAML.body.amlTransactionCheckStatus === 'Blocked') {
          confirmModalRef.current.onClose();
          dispatch(
            SetToast(
              'This transfer cannot be processed for the selected beneficiary.',
              'danger'
            )
          );
          return;
        } else if (responseAML.body.amlTransactionCheckStatus === 'Pending') {
          confirmModalRef.current.onClose();
          dispatch(
            SetToast(
              'The selected beneficiary has not yet been activated for transfers, please try again later',
              'warning'
            )
          );
          return;
        } else {
          confirmModalRef.current.onClose();
          dispatch(
            SetToast(
              'The selected beneficiary has not yet been activated for transfers, please try again later',
              'warning'
            )
          );
          return;
        }
      } catch (e) {
        confirmModalRef.current.onClose();
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } else if (props.transferType === 'splitBill') {
      //todo check with BE - do nothing for now
      setTxnDetails({
        txnAmt: props.amount,
        vatAmt: 0,
        feeAmt: 0,
        total: props.amount,
        contactsList: props.sendTo.contactsList,
      });
    } else if (props.transferType === 'bulkRequest') {
      //todo check with BE - do nothing for now
      setTxnDetails({
        txnAmt: props.amount,
        vatAmt: 0,
        feeAmt: 0,
        total: props.amount,
        contactsList: props.sendTo.contactsList,
      });
    } else if (props.transferType === 'betweenCards') {
      try {
        let response;
        if (props.sendTo.from.isWallet === true) {
          response = await API.API_Calls.Cards.validateCardLoad({
            // targetCurrencyAlpha: props.sendTo.to.currency,
            // targetCurrencyCode: props.sendTo.to.currencyCode,
            // targetAmt: parseFloat(props.sendTo.amt),
            // sourceWalletNum: userWallets[0].id,
            // targetVpan: props.sendTo.vpan,
            // userId: consumerId,
            targetCardVPAN: props.sendTo.vpan,
            sourceWalletNumber: userWallets[0].id,
            targetAmount: {
              currency: props.sendTo.to.currency,
              value: parseFloat(props.sendTo.amt),
            },
            accountNumber: props.sendTo.id,
            transactionRequestType: 'CARD_LOADING',
          });
        } else if (props.sendTo.to.isWallet === true) {
          response = await API.API_Calls.Cards.validateCardUnLoad({
            // walletNum: userWallets[0].id,
            // refCode: Util.Functions.GenerateRandomKey(12).key,
            // transactionCurrency: props.sendTo.to.currency,
            // transactionAmount: props.sendTo.amt,
            // vpan: props.sendTo.vpan,
            // customerCode: consumerId,
            sourceCardVPAN: props.sendTo.vpan,
            targetWallet: userWallets[0].id,
            sourceAmount: {
              currency: props.sendTo.from.currency,
              value: parseFloat(props.sendTo.amt),
            },
            AccountNumber: props.sendTo.id,
            transactionRequestType: 'CARD_UNLOADING',
          });
        } else {
          response = await API.API_Calls.Cards.cardExchangeCurrency({
            type: 'validate',
            description: 'Testing',
            vpan: props.sendTo.vpan,
            amount: props.sendTo.amt,
            toCurrency: props.sendTo.to.currency,
            fromCurrency: props.sendTo.from.currency,
            accountNumber: props.sendTo.id,
            consumerId: userConsumerId,
          });
        }
        if (response.withError === true) {
          confirmModalRef.current.onClose();
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        if (props.sendTo.to.isWallet === true) {
        }
        API.setHeaderData({
          xVerificationToken: response.body.xVerificationToken,
        });
        setTxnDetails({
          toSendAmount: props.sendTo.amt,
          toSendCurrency:
            props.sendTo.type === 'load'
              ? props.sendTo.to.currency
              : props.sendTo.from.currency,
          totalCur: props.sendTo.from.currency,
          txnAmt: response.body.sourceAmount
            ? response.body.sourceAmount.value
            : response.body.targetAmount.value,
          txnCurrency: response.body.sourceAmount
            ? response.body.sourceAmount.currency
            : response.body.targetAmount.currency,
          vatAmt: response.body.vatAmount.value,
          vatAmtc: response.body.vatAmount.currency,
          feeAmt: response.body.feeAmount.value,
          feeAmtc: response.body.feeAmount.currency,
          total:
            props.sendTo.type === 'load'
              ? response.body.sourceAmount.value +
                response.body.feeAmount.value +
                response.body.vatAmount.value
              : parseFloat(props.sendTo.amt) +
                response.body.feeAmount.value +
                response.body.vatAmount.value,
          sendAmt: props.sendTo.exchangeAmount,
        });
      } catch (e) {
        confirmModalRef.current.onClose();
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } else if (props.transferType === 'cardReplacement' || 'cardRenewal') {
      let feeCode;
      if (props.transferType === 'cardRenewal') {
        feeCode = Util.Constants.FEE_CODE.ANNUAL_FEE;
      } else if (props.transferType === 'cardReplacement') {
        feeCode = props.sendTo.reasonForReplacement;
      }
      try {
        const response = await API.API_Calls.Cards.getCardFee({
          cardProductCode: props.sendTo.cardProduct,
          feeCode: feeCode,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        setTxnDetails({
          txnAmt: null,
          vatAmt: response.body.vatAmt ? response.body.vatAmt : 0,
          feeAmt: response.body.feeAmt ? response.body.feeAmt : 0,
          total: response.body.vatAmt + response.body.feeAmt,
        });
      } catch (e) {
        confirmModalRef.current.onClose();
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } else {
      try {
        if (userNotFound === true) {
          setTxnDetails({
            txnAmt: amount,
            vatAmt: 0,
            feeAmt: 0,
            total: amount,
          });
          return;
        }
        const response = await API.API_Calls.Transfers.walletToMobileValidation(
          {
            amt: parseFloat(amount),
            currency: 'SAR',
            paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
            sourceWalletNum: userWallets[0].id,
            targetMobileNum: props.sendTo,
          }
        );

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        const txnAmt = amount;
        const txnVat = response.body[0].vatAmt.value;
        const feeCategory = response.body[0].category;
        const feePercentage = response.body[0].percentage;
        const txnFee = response.body[0].feeAmt.value;
        //get total and correct fee amount
        const calculation = Util.Functions.CalculateFees({
          category: feeCategory,
          percentage: feePercentage,
          txnAmt: txnAmt,
          vatAmt: txnVat,
          feeAmt: txnFee,
        });

        setTxnDetails({
          txnAmt: txnAmt,
          vatAmt: txnVat,
          feeAmt: calculation.fee,
          total: calculation.total,
        });
      } catch (e) {
        confirmModalRef.current.onClose();
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    }
  };

  //used when the user slide the confirmation
  const onConfirm = async () => {
    onSubmit();
    return Promise.reject();
  };

  //submit transaction
  //this api will be called eigth from "confirm" function or directly if the user is not logged in
  const onSubmit = async (password: string) => {
    return new Promise(async (resolve, reject) => {
      setSubmitting(true);
      try {
        let response;
        if (props.transferType === 'toMerchant') {
          response = await API.API_Calls.Transfers.walletToMerchantExecution({
            amt: parseFloat(enteredAmount),
            currency: Util.Constants.CURRENCY,
            paymentDescription: 'Testing',
            paymentPurposeCode:
              enterAmtScreenDetails.current?.purposeOfTransfer || '001',
            paymentType:
              Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MERCHANT_QR,
            sourceWalletNum: userWallets[0].id,
            targetTerminalId: props.sendTo,
          });
        } else if (props.transferType === 'toWallet') {
          await sendOTP();
          return;
          // response = await API.API_Calls.Transfers.walletToWalletExecution({
          //   amt: parseFloat(enteredAmount),
          //   currency: Util.Constants.CURRENCY,
          //   paymentDescription:
          //     enterAmtScreenDetails?.current?.description || '---',
          //   paymentPurposeCode:
          //     enterAmtScreenDetails.current?.purposeOfTransfer,
          //   paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY,
          //   sourceWalletNum: userWallets[0].id,
          //   targetWalletNum: props.sendTo,
          // });
        } else if (props.transferType === 'requestMoney') {
          //request money from mobile number
          response = await API.API_Calls.MoneyRequest.moneyRequestCreate({
            amount: parseFloat(enteredAmount),
            currency: 'SAR',
            receiverMobileNumber: props.sendTo,
            requesterMobileNumber: userMobile,
            requesterWalletNumber: userWallets[0].id,
            transactionRequestType:
              Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST,
            transactionPurpose: '001',
            transactionDescription: enterAmtScreenDetails.current.description,
          });
        } else if (props.transferType === 'toBeneficiary') {
          //request money from mobile number
          response = await API.API_Calls.Transfers.walletToBankExecute({
            amount: parseFloat(enteredAmount),
            currency: 'SAR',
            targetAdhocBeneficiaryIBAN: props.sendTo.iban,
            targetAdhocBeneficiaryFullName: props.sendTo.fullName,
            targetAdhocBeneficiaryBankCode: props.sendTo.bankCode,
            sourceWalletNumber: userWallets[0].id,
            transactionRequestType:
              Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
            transactionPurpose: '001',
            transactionDescription: enterAmtScreenDetails.current.description,
          });
        } else if (props.transferType === 'internationalBenef') {
          //request money from mobile number
          response = await API.API_Calls.MoneyGram.executeMoneyGramTransfer(
            txnDetails.moneyGramBodyDetails
          );
        } else if (props.transferType === 'splitBill') {
          //request money from mobile number
          response = await API.API_Calls.MoneyRequest.moneyRequestBulkCreate({
            transactionRequestType:
              Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST,
            transactionPurpose: '001',
            transactionDescription: props.sendTo.note,
            requesterWalletNumber: userWallets[0].id,
            requesterMobileNumber: userMobile,
            parentTransactionReferenceId: props.sendTo.billRef,
            subMoneyRequests: props.sendTo.contactsList.map((x) => ({
              amount: {value: parseFloat(x.amt), currency: x.currency},
              receiverMobileNumber: x.mobile,
              nationality: x.nationality,
            })),
          });
        } else if (props.transferType === 'bulkRequest') {
          //request money from mobile number
          response = await API.API_Calls.MoneyRequest.moneyRequestBulkCreate({
            transactionRequestType:
              Util.Constants.TRANSACTION_REQUEST_TYPES.CONSUMER_MONEY_REQUEST,
            transactionPurpose: '001',
            transactionDescription: props.sendTo.note,
            requesterWalletNumber: userWallets[0].id,
            requesterMobileNumber: userMobile,
            parentTransactionReferenceId: props.sendTo.billRef,
            subMoneyRequests: props.sendTo.contactsList.map((x) => ({
              amount: {value: parseFloat(x.amt), currency: x.currency},
              receiverMobileNumber: x.mobile,
              nationality: x.nationality,
            })),
          });
        } else if (props.transferType === 'betweenCards') {
          if (props.sendTo.from.isWallet === true) {
            response = await API.API_Calls.Cards.executeCardLoad({
              targetCardVPAN: props.sendTo.vpan,
              sourceWalletNumber: userWallets[0].id,
              targetAmount: {
                currency: props.sendTo.to.currency,
                value: parseFloat(props.sendTo.amt),
              },
              accountNumber: props.sendTo.id,
              transactionRequestType: 'CARD_LOADING',
            });
          } else {
            response = await API.API_Calls.Cards.executeCardUnLoad({
              sourceCardVPAN: props.sendTo.vpan,
              targetWallet: userWallets[0].id,
              sourceAmount: {
                currency: props.sendTo.from.currency,
                value: parseFloat(props.sendTo.amt),
              },
              targetAmount: {
                currency: txnDetails.txnCurrency,
                value: parseFloat(txnDetails.txnAmt),
              },
              accountNumber: props.sendTo.id,
              transactionRequestType: 'CARD_UNLOAD',
            });
          }
        } else if (props.transferType === 'cardReplacement' || 'cardRenewal') {
          // try {
          let action;
          if (props.transferType === 'cardRenewal') {
            action = Util.Constants.FEE_CODE.ANNUAL_FEE;
          } else if (props.transferType === 'cardReplacement') {
            action = props.sendTo.reasonForReplacement;
          }

          response = await API.API_Calls.Cards.cardManage({
            Action: Util.Functions.CardManageAction(action),
            InstitutionCode: '0001',
            Vpan: props.sendTo.vPan,
            Address: {
              additionalNumber: props.sendTo.applicationAddress?.additionalNo,
              buildingNumber: props.sendTo.applicationAddress?.buildingNo,
              city: props.sendTo.applicationAddress?.City,
              country: '682',
              district: props.sendTo.applicationAddress?.district,
              postalCode: props.sendTo.applicationAddress?.postalCode,
              streetName: props.sendTo.applicationAddress?.street,
              unitNumber: props.sendTo.applicationAddress?.unitNO,
            },
            CustomerCode: userConsumerId,
          });

          if (response.withError === true) {
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
            confirmModalRef.current.onClose();
            return;
          }
          //
          //   setTxnDetails({
          //     txnAmt: null,
          //     vatAmt: response.body.vatAmt ? response.body.vatAmt : 0,
          //     feeAmt: response.body.feeAmt ? response.body.feeAmt : 0,
          //     total: response.body.vatAmt + response.body.feeAmt,
          //   });
          // } catch (e) {

          //   dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
          // }
        } else {
          //to mobile
          if (userNotFound === true) {
            response = await API.API_Calls.Transfers.moneyGift({
              amount: parseFloat(enteredAmount),
              currency: 'SAR',
              transactionRequestType:
                Util.Constants.TRANSACTION_REQUEST_TYPES.SEND_MONEY,
              targetMobileNumber: props.sendTo,
              sourceWalletNumber: userWallets[0].id,
            });
          } else {
            response = await API.API_Calls.Transfers.walletToMobileExecution({
              amt: parseFloat(enteredAmount),
              currency: Util.Constants.CURRENCY,
              paymentDescription: enterAmtScreenDetails.current?.description,
              paymentPurposeCode:
                enterAmtScreenDetails.current?.purposeOfTransfer,
              paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY_MOBILE,
              sourceWalletNum: userWallets[0].id,
              targetMobileNum: props.sendTo,
            });
          }
        }

        if (response.withError === true) {
          if (response.errorCode === 'E430191') {
            IVROpen();
          } else {
            // dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            setSubmitting(false);
            return;
          }
        } else {
          //store transaction id before set success to true
          if (props.transferType === 'internationalBenef') {
            resultTxnId.current = response.body.referenceNumber;
          } else {
            resultTxnId.current = response.body.transactionId;
          }
          setSubmitting(false);
          setShowSuccess(true);
        }
      } catch (e) {
        console.error(e);
        if (props.transferType === 'betweenCards') {
          dispatch(
            SetToast(
              t(`errorCodes.${e.errorCode}`, {
                var1:
                  parseFloat(props.sendTo.amt) +
                  ' ' +
                  props.sendTo.from.currency,
                var2:
                  parseFloat(txnDetails.total) +
                  ' ' +
                  props.sendTo.from.currency,
              }),
              'danger'
            )
          );
          setSubmitting(false);
          return;
        }
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        setSubmitting(false);
      }
    });
  };

  const appHeaderRender = React.useCallback(() => {
    switch (props.transferType) {
      case 'requestMoney':
        return 'general.newMoneyReq';
      default:
        return 'general.newTrans';
    }
  }, []);
  const sendOTP = async () => {
    try {
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET,
        params: {
          // sourceWalletNum: userWallets[0].id,
          targetWalletNum: props.sendTo,
          // sourceWalletNumber: userWallets[0].id,
          // targetMobileNumber: props.sendTo,
          Amount: enteredAmount,
          // AMOUNT: enteredAmount,
        },
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setSubmitting(false);
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      otpRef.current = response.body.OTPReference;
      setSubmitting(false);
      modalRef.current.open('top');
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setSubmitting(false);
    }
  };
  const submitOTP = async (otp: string) => {
    setIsSubmittingOTP(true);
    try {
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: otpRef.current,
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET,
        params: {
          // sourceWalletNum: userWallets[0].id,
          targetWalletNum: props.sendTo,
          // sourceWalletNumber: userWallets[0].id,
          // targetMobileNumber: props.sendTo,
          Amount: enteredAmount,
          // AMOUNT: enteredAmount,
        },
      });
      if (response.withError === true) {
        // if (response.errorCode === 'E430057') {
        //   setForceResend(true);
        //   dispatch(SetToast(t('authentication.messages.16'), 'success'));
        // } else {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        // }
        setIsSubmittingOTP(false);
        return Promise.reject();
      }
      API.setHeaderData({otpToken: response.body.otpToken});
    } catch (e) {
      // console.error(e)
      // if (e.errorCode === 'E430057') {
      //   setForceResend(true);
      //   dispatch(SetToast(t('authentication.messages.16'), 'success'));
      // } else {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      // }
      setIsSubmittingOTP(false);
      return Promise.reject();
    }
    setIsSubmittingOTP(false);
    modalRef.current.close();
    setSubmitting(true);
    try {
      const response = await API.API_Calls.Transfers.walletToWalletExecution({
        amt: parseFloat(enteredAmount),
        currency: Util.Constants.CURRENCY,
        paymentDescription:
          enterAmtScreenDetails?.current?.description || '---',
        paymentPurposeCode: enterAmtScreenDetails.current?.purposeOfTransfer,
        paymentType: Util.Constants.TRANSACTION_REQUEST_TYPES.PAY,
        sourceWalletNum: userWallets[0].id,
        targetWalletNum: props.sendTo,
      });
      if (response.withError === true) {
        if (response.errorCode === 'E430191') {
          IVROpen();
        } else {
          // dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setSubmitting(false);
          return;
        }
      }
      resultTxnId.current = response.body?.transactionId;
      setSubmitting(false);
      setShowSuccess(true);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      setSubmitting(false);
    }
  };

  const resendOTP = async () => {
    try {
      const response = await API.API_Calls.Authentication.resendOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.WALLET_TO_WALLET,
        otpRef: otpRef.current,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      API.setHeaderData({otpToken: response.body.OTPToken});
      otpRef.current = response.body.reference;
      dispatch(SetToast(t('authentication.messages.16'), 'success'));
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  return (
    <>
      <TransferProcessContext.Provider
        {...getTestId(
          'TransferProcessContext.Provider.056a9df8-06f3-40cc-893a-ef6a736ae12e'
        )}
        value={{
          amt: enteredAmount,
          setLoader: setLoaderStatus,
          txnDetails: txnDetails,
          sendToDetails: sendToDetails,
          sendFromDetails: sendFromDetails,
          notURPayCustomer: userNotFound,
          moneyGramDetails: props.sendTo,
          enterAmtScreenDetails: enterAmtScreenDetails.current,
        }}>
        {
          //in case the user close this modal we are going to call parent close
          showEnterAmount === true && (
            <TransferProcess_EnterAmt
              {...getTestId(
                'TransferProcess_EnterAmt.2fa6e585-d2d2-4bb8-a8c9-c3cad898a621'
              )}
              headerTitle={t(appHeaderRender())}
              onMoneyEntered={onMoneyEntered}
              close={props.close}
              txnType={props.transferType}
              showIncludeFeesSwitch={false}
            />
          )
        }
        {enteredAmount !== null && (
          <TransferProcess_Confirmation
            {...getTestId(
              'TransferProcess_Confirmation.e5babcf2-7f69-43b6-9fa8-10aa9ee2f03d'
            )}
            {...props}
            close={closeConfirmModal}
            forwardRef={confirmModalRef}
            onConfirm={onConfirm}
          />
        )}
        {showPasscode === true && (
          <TransferProcess_Passcode
            {...getTestId(
              'TransferProcess_Passcode.2941f599-3fcb-4ba6-8b92-6c10a2b1e66d'
            )}
            close={closePasscode}
            onSubmit={onSubmit}
          />
        )}
        {showSuccess === true && (
          <TransferProcess_SuccessPage
            {...getTestId(
              'TransferProcess_SuccessPage.cc83a3b3-aeec-4996-96ee-370c956ab649'
            )}
            txnId={resultTxnId.current}
            transferType={props.transferType}
            currency={props.currency}
            close={async () => {
              props.close.bind(this, true)();
            }}
          />
        )}
        {submitting === true && (
          <Loader
            {...getTestId('Loader.1b32148f-c8a3-46f0-8d4b-ea5035d8cdf3')}
            visible={true}
          />
        )}
        <SliderModalV2
          {...getTestId('SliderModalV2.0fd55bd8-c796-43d6-b650-273d9f8db051')}
          ref={modalRef}
          withPaddingBottom={false}
          onClose={() => setSubmitting(false)}>
          <OTP
            {...getTestId('OTP.c2c93e5a-cd3f-4258-94d0-ab87d9b0cae2')}
            autoFocus={true}
            submitting={isSubmittingOTP}
            onSubmit={submitOTP}
            resendAction={resendOTP}
            title={t('authentication.verificationCode')}
            message={t('authentication.messages.3') + ' 05XXXX' + lastFourDigit}
            // forceResend={forceResend}
            // setForceResend={setForceResend}
            close={() => {}}
            isPage={false}
          />
        </SliderModalV2>
      </TransferProcessContext.Provider>
      <SendMoneyToURPayIVRModal
        {...getTestId(
          'SendMoneyToURPayIVRModal.240a4176-7d85-43ad-8345-25bce921cf96'
        )}
        ref={IVRRef}
        close={props.close}
        data={{name: sendToDetails?.value1, amount: '600'}}
      />
      <InsufficientBalanceModal
        {...getTestId(
          'InsufficientBalanceModal.240a4176-7d85-43ad-8345-25bce921cf96'
        )}
        modalRef={insufficientBalancemodalRef}
        onPressAddMoney={() => {
          insufficientBalancemodalRef?.current?.close();
        }}
      />
    </>
  );
};
