// @flow
import _ from 'lodash';
import type {
  APIResponseHeaderType,
  APIResponseStructureType,
  APIResponseType,
} from '../util/types';
import type {
  AmendMoneygramReqType,
  CancelMoneygramReqType,
  EstimatePriceReqType,
  EstimatePriceReqTypeV2,
  EstimatePriceResType,
  EstimatePriceResTypeV2,
  ExcuteAMLTrnasactionCheckReqType,
  ExcuteAMLTrnasactionCheckResType,
  FeesInquiryReqType,
  FeesInquiryResType,
  GetMoneyGramBeneficiaryDynamicFieldsReqType,
  GetMoneyGramBeneficiaryDynamicFieldsResType,
  GetMoneyGramDetailsReqType,
  GetMoneyGramLookupReqType,
  getMoneyGramRewardsDetailsReqType,
  getMoneyGramRewardsDetailsResType,
  getMoneyGramRewardsRedemptionIDReqType,
  getMoneyGramRewardsRedemptionIDResType,
  ResolveMoneygramReqType,
  ValidateMoneyGramTransferReqType,
} from './moneygram.types';
import {Util} from 'urpay/utils';
import i18n from 'i18next';
import analyticsService from 'src/firebase/firebaseAnalytics/analytics';
import {
  buildRemittanceEventData,
  REMITTANCE_DATA,
} from '../firebase/firebaseAnalytics/analyticApis';

class MoneyGramMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getMoneyGramBeneficiaryDynamicFieldsReq(
    req: GetMoneyGramBeneficiaryDynamicFieldsReqType
  ): any {
    return {
      receiveCountry: req.receiveCountry,
      deliveryOption: req.deliveryOption,
      receiveCurrency: req.receiveCurrency,
      receiveAgentID: req.receiveAgentID,
    };
  }

  getMoneyGramBeneficiaryDynamicFieldsRes(
    res: any
  ): {body: GetMoneyGramBeneficiaryDynamicFieldsResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body.map((element) => ({
        xmlTag: element.xmlTag,
        visibility: element.visibility,
        fieldLabel: element.fieldLabel,
        displayOrder: element.displayOrder,
        fieldCategory: element.fieldCategory,
        fieldCategoryLabel: element.fieldCategoryLabel,
        dynamic: element.dynamic,
        fieldMax: element.fieldMax,
        fieldMin: element.fieldMin,
        dataType: element.dataType,
        enumerated: element.enumerated,
        defaultValue: element.defaultValue,
        validationRegEx: element.validationRegEx,
        arrayName: element.arrayName,
        arrayLength: element.arrayLength,
        exampleFormat: element.exampleFormat,
        enumeratedValues: {
          enumeratedValueInfo:
            element?.enumeratedValues?.enumeratedValueInfo?.map(
              (innerElement) => ({
                value: innerElement.value,
                label: innerElement.label,
              })
            ),
        },
      })),
    };
  }

  getMoneyGramLookupReq(req: GetMoneyGramLookupReqType): any {
    return {
      countryCode: req.countryCode,
      returnCountriesList: req.returnCountriesList,
      returnCountryCurrenciesList: req.returnCountryCurrenciesList,
      returnStatesList: req.returnStatesList,
      returnCurrenciesList: req.returnCurrenciesList,
      returnDeliveryOptionsList: req.returnDeliveryOptionsList,
    };
  }

  getMoneyGramLookupRes(
    res: any
  ): {body: GetMoneyGramBeneficiaryDynamicFieldsResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        countriesList: _.sortBy(body.countriesList, (x) => x.countryName)?.map(
          (element) => ({
            baseReceiveCurrency: element.baseReceiveCurrency,
            countryCode: element.countryCode,
            countryLegacyCode: element.countryLegacyCode,
            countryName: element.countryName,
            directedSendCountry: element.directedSendCountry === 'Y',
            isZipCodeRequired: element.isZipCodeRequired === 'Y',
            mgDirectedSendCountry: element.mgDirectedSendCountry === 'Y',
            receiveActive: element.receiveActive === 'Y',
            sendActive: element.sendActive === 'Y',
          })
        ),
        countryCurrenciesList: body.countryCurrenciesList?.map((element) => ({
          agentManaged: element.mgManaged,
          baseCurrency: element.baseCurrency,
          checkDigitAlg: element.checkDigitAlg,
          countryCode: element.countryCode,
          deliveryOption: element.deliveryOption,
          indicativeRateAvailable: element.indicativeRateAvailable === 'Y',
          localCurrency: element.localCurrency,
          mgManaged: element.mgManaged,
          receiveAgentAbbreviation: element.receiveAgentAbbreviation,
          receiveAgentId: element.receiveAgentId,
          receiveCurrency: element.receiveCurrency,
          validationExprs: element.validationExprs,
        })),
        statesList: body.statesList?.map((element) => ({
          countryCode: element.countryCode,
          stateProvinceCode: element.stateProvinceCode,
          stateProvinceName: element.stateProvinceName,
        })),
        currenciesList: body.currenciesList?.map((element) => ({
          currencyCode: element.currencyCode,
          currencyName: element.currencyName,
          currencyPrecision: element.currencyPrecision,
        })),
        deliveryOptionsList: body.deliveryOptionsList?.map((element) => ({
          deliveryOption: element.deliveryOption,
          deliveryOptionId: element.deliveryOptionId,
          deliveryOptionName: Util.Functions.MoneyGramLabeling(
            element.deliveryOption,
            element.deliveryOptionName
          ),
          dssOption: element.dssOption,
        })),
      },
    };
  }

  validateMoneyGramTransferReq(req: ValidateMoneyGramTransferReqType): any {
    return {
      receiveAmount: req.receiveAmount,
      beneficiaryId: req.beneficiaryId,
      sourceConsumerId: req.sourceConsumerId,
      sourceWalletNumber: req.sourceWalletNumber,
      deliveryOption: req.deliveryOption,
      sendAmount: req.sendAmount,
      sendCurrency: req.sendCurrency,
      transactionRequestType: req.transactionRequestType,
      promoCode: req.promoCode?.trim?.(),
      referralCode: req.referralCode,
      purposeOfTransaction: req.purposeOfTransaction,
      sourceOfIncome: req.sourceOfIncome,
      senderOccupation: req.senderOccupation,
      senderIntendedUseOfMGIServices: req.senderIntendedUseOfMGIServices,
      destinationState: req.destinationState,
      receiveCountry: req.receiveCountry,
      receiveCurrency: req.receiveCurrency,
      receiverFirstName: req.receiverFirstName,
      receiverMiddleName: req.receiverMiddleName,
      receiverLastName: req.receiverLastName,
      receiverLastName2: req.receiverLastName2,
      receiverAddress: req.receiverAddress,
      receiverCity: req.receiverCity,
      receiverPhoneNumber: req.receiverPhoneNumber,
      receiverDateOfBirth: req.receiverDateOfBirth,
      receiverCountryOfBirth: req.receiverCountryOfBirth,
      receivercitizenship: req.receivercitizenship,
      receiverIdNumber: req.receiverIdNumber,
      receiverIdType: req.receiverIdType,
      receiverIdIssuanceCountry: req.receiverIdIssuanceCountry,
      receiverOccupation: req.receiverOccupation,
      receiverRelationship: req.receiverRelationship,
      receiverPhoneCountryCode: req.receiverPhoneCountryCode,
      accountNumber: req.accountNumber,
      bankIdentifier: req.bankIdentifier,
      receiveAgentID: req.receiveAgentID,
      amlTransactionCheckId: req.amlTransactionCheckId,
      transactionScreeningRequestBody: req.transactionScreeningRequestBody,
      sendAmountIncludingFees: req.sendAmountIncludingFees,
      vCashAmount: req.vCashAmount,
      receiverDynamicFields: {
        keyValuePair: req.receiverDynamicFields?.keyValuePair
          ?.filter((v) => !(_.isNil(v) || _.isEmpty(v)))
          ?.map((element) => ({
            fieldName: Object.keys(element)[0],
            fieldValue: element[Object.keys(element)[0]],
          })),
      },
    };
  }

  validateMoneyGramTransferRes(
    res: any,
    req: ValidateMoneyGramTransferReqType
  ): {body: any} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);

    if (validate !== null) {
      analyticsService.logEvent(
        REMITTANCE_DATA.REMITTANCE_VALIDATION_FAILED,
        buildRemittanceEventData(req)
      );

      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    analyticsService.logEvent(
      REMITTANCE_DATA.REMITTANCE_VALIDATION_SUCCESS,
      buildRemittanceEventData(req)
    );
    return {
      withError: false,
      body: {
        executeBody: body,
        token: httpHeader.moneygramSignature,
        beneficiaryId: body.beneficiaryId,
        amlId: body.amlTransactionCheckId,
        mgiTransactionSessionID: body.mgiTransactionSessionID,
        feeInfo: {
          totalVatAmount: body.feeInfo?.totalVatAmount,
          exchangeRateApplied: body.feeInfo?.exchangeRateApplied,
          estimatedReceiveAmount: body.feeInfo?.estimatedReceiveAmount,
          estimatedReceiveCurrency: body.feeInfo?.estimatedReceiveCurrency,
          estimatedExchangeRate: body.feeInfo?.estimatedExchangeRate,
          validReceiveAmount: body.feeInfo?.validReceiveAmount,
          validReceiveCurrency: body.feeInfo?.validReceiveCurrency,
          sendAmounts: {
            sendAmount: body.feeInfo?.sendAmounts?.sendAmount,
            sendCurrency: body.feeInfo?.sendAmounts?.sendCurrency,
            totalSendFees: body.feeInfo?.sendAmounts?.totalSendFees,
            totalDiscountAmount: body.feeInfo?.sendAmounts?.totalDiscountAmount,
            totalSendTaxes: body.feeInfo?.sendAmounts?.totalSendTaxes,
            totalAmountToCollect:
              body.feeInfo?.sendAmounts?.totalAmountToCollect,
          },
          receiveAmounts: {
            payoutCurrency: body.feeInfo?.receiveAmounts?.payoutCurrency,
            totalReceiveFees: body.feeInfo?.receiveAmounts?.totalReceiveFees,
            totalReceiveTaxes: body.feeInfo?.receiveAmounts?.totalReceiveTaxes,
            totalReceiveAmount:
              body.feeInfo?.receiveAmounts?.totalReceiveAmount,
          },
        },
      },
    };
  }

  executeMoneyGramReq(req) {
    return req;
  }

  executeMoneyGramRes(res, req) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      analyticsService.logEvent(
        REMITTANCE_DATA.REMITTANCE_EXECUTE_FAILED,
        buildRemittanceEventData(req)
      );
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    analyticsService.logEvent(
      REMITTANCE_DATA.REMITTANCE_EXECUTE_SUCCESS,
      buildRemittanceEventData(req)
    );
    return {
      withError: false,
      body: {
        transactionReferenceId: body.transactionReferenceId,
        referenceNumber: body.referenceNumber,
        partnerConfirmationNumber: body.partnerConfirmationNumber,
        partnerName: body.partnerName,
        expectedDateOfDelivery: body.expectedDateOfDelivery,
        transactionDateTime: body.transactionDateTime,
        TotalAmount: body.TotalAmount,
        vCashAmount: body.vCashAmount,
        netAmount: body.netAmount,
      },
    };
  }

  getMoneygramDetailsReq(req: GetMoneyGramDetailsReqType) {
    return {};
  }

  getMoneygramDetailsRes(res) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  cancelMoneygramReq(req: CancelMoneygramReqType) {
    return {
      transactionReferenceId: req.txnRef,
      walletNumber: req.walletNum,
      reversalReason: req.reason,
    };
  }

  cancelMoneygramRes(res) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  amendMoneygramReq(req: AmendMoneygramReqType) {
    return {
      sourceWalletNumber: req.walletNum,
      transactionReferenceNumber: req.txnRef,
      receiverInfo: {
        beneficiaryId: req.beneficiaryId,
        firstName: req.firstName,
        middleName: req.middleName,
        lastName: req.lastName,
        lastName2: req.lastName2,
      },
    };
  }

  amendMoneygramRes(res) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  resolveMoneygramReq(req: ResolveMoneygramReqType) {
    return {
      beneficiaryId: req.beneficiaryId,
      purposeOfTransaction: req.purposeOfTransaction,
      receiverCitizenship: req.receiverCitizenship,
      receiverCityOfBirth: req.receiverCityOfBirth,
      receiverCountryOfBirth: req.receiverCountryOfBirth,
      receiverDateOfBirth: req.receiverDateOfBirth,
      receiverFatherName: req.receiverFatherName,
      receiverFirstName: req.receiverFirstName,
      receiverGrandFatherName: req.receiverGrandFatherName,
      receiverLastName: req.receiverLastName,
      receiverMobile: req.receiverMobile,
      receiverOccupation: req.receiverOccupation,
      senderCitizenship: req.senderCitizenship,
      senderCityOfBirth: req.senderCityOfBirth,
      senderCountryOfBirth: req.senderCountryOfBirth,
      senderDateOfBirth: req.senderDateOfBirth,
      senderFatherName: req.senderFatherName,
      senderFirstName: req.senderFirstName,
      senderGrandFatherName: req.senderGrandFatherName,
      senderLastName: req.senderLastName,
      senderMobile: req.senderMobile,
      senderOccupation: req.senderOccupation,
      senderReceiverRelationship: req.senderReceiverRelationship,
      transactionId: req.transactionId,
      walletNumber: req.walletNumber,
    };
  }

  resolveMoneygramRes(res) {
    const body = res.body;
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }

  resolveMoneygramReqV2(req: any) {
    const payload: any = {
      mtoType: 'MoneyGram',
      purposeOfTransaction: req.purposeOfTransaction,
      transactionReferenceNumber: req.transactionId,
      walletNumber: req.walletNumber,
      externalTransactionId: req.externalTransactionId,
      isSenderResolveNeeded: req.isSenderResolveNeeded || false,
      isReceiverResolveNeeded: req.isReceiverResolveNeeded || false,
    };

    // Add receiver info if provided
    if (req.receiver) {
      payload.receiver = {
        beneficiaryId: req.beneficiaryId,
        cityOfBirth: req.receiver.cityOfBirth,
        countryOfBirth: req.receiver.countryOfBirth,
        countryOfResidence: req.receiver.countryOfResidence,
        citizenship: req.receiver.citizenship,
        dateOfBirth: req.receiver.dateOfBirth,
        firstName: req.receiver.firstName,
        lastName: req.receiver.lastName,
        middleName: req.receiver.middleName,
        mobile: req.receiver.mobile,
        mobileCountryCode: req.receiver.mobileCountryCode,
        nationality: req.receiver.nationality,
        occupation: req.receiver.occupation,
        thirdName: req.receiver.thirdName,
        address: req.receiver.address,
      };
    }

    // Add sender info if provided
    if (req.sender) {
      payload.sender = {
        cityOfBirth: req.sender.cityOfBirth,
        countryOfBirth: req.sender.countryOfBirth,
        dateOfBirth: req.sender.dateOfBirth,
        citizenship: req.sender.citizenship,
        firstName: req.sender.firstName,
        lastName: req.sender.lastName,
        middleName: req.sender.middleName,
        nationality: req.sender.nationality,
        occupation: req.sender.occupation,
        receiverRelationship: req.sender.receiverRelationship,
        thirdName: req.sender.thirdName,
      };
    }

    return req;
  }

  feesInquiryReq(req: FeesInquiryReqType) {
    return {
      deliveryOption: req.deliveryOption,
      sendAmount: req.sendAmount,
      sendCurrency: req.sendCurrency,
      promoCode: req.promoCode,
      receiveCountry: req.receiveCountry,
      receiveCurrency: req.receiveCurrency,
    };
  }

  feesInquiryRes(res: FeesInquiryResType) {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        feeInfo: body.feeInfo.map((element) => ({
          validReceiveCurrency: element.validReceiveCurrency,
          validExchangeRate: element.validExchangeRate,
          estimatedReceiveAmount: element.estimatedReceiveAmount,
          estimatedExchangeRate: element.estimatedExchangeRate,
          totalAmount: element.totalAmount,
          receiveCountry: element.receiveCountry,
          deliveryOption: element.deliveryOption,
          receiveAmountAltered: element.receiveAmountAltered,
          revisedInformationalFee: element.revisedInformationalFee,
          deliveryOptId: element.deliveryOptId,
          deliveryOptDisplayName: element.deliveryOptDisplayName,
          mgiTransactionSessionID: element.mgiTransactionSessionID,
          sendAmountAltered: element.sendAmountAltered,
          sendAmounts: {
            sendAmount: element.sendAmounts.sendAmount,
            sendCurrency: element.sendAmounts.sendCurrency,
            totalSendFees: element.sendAmounts.totalSendFees,
            totalDiscountAmount: element.sendAmounts.totalDiscountAmount,
            totalSendTaxes: element.sendAmounts.totalSendTaxes,
            totalAmountToCollect: element.sendAmounts.totalAmountToCollect,
            detailSendAmounts: element.sendAmounts.detailSendAmounts.map(
              (innerElement) => ({
                amountType: innerElement.amountType,
                amount: innerElement.amount,
                amountCurrency: innerElement.amountCurrency,
              })
            ),
          },
          receiveAmounts: {
            receiveAmount: element.receiveAmounts,
            receiveCurrency: element.receiveAmounts,
            validCurrencyIndicator: element.receiveAmounts,
            payoutCurrency: element.receiveAmounts,
            totalReceiveFees: element.receiveAmounts,
            totalReceiveTaxes: element.receiveAmounts,
            totalReceiveAmount: element.receiveAmounts,
            receiveFeesAreEstimated: element.receiveAmounts,
            receiveTaxesAreEstimated: element.receiveAmounts,
            detailEstimatedReceiveAmounts:
              element.receiveAmounts.detailEstimatedReceiveAmounts.map(
                (innerElement) => ({
                  amountType: innerElement.amountType,
                  amount: innerElement.amount,
                  amountCurrency: innerElement.amountCurrency,
                })
              ),
          },
        })),
      },
    };
  }

  excuteAMLTrnasactionCheckReq(req: ExcuteAMLTrnasactionCheckReqType) {
    return {
      amlTransactionCheckId: req.amlTransactionCheckId,
      transactionType: req.transactionType,
      sendAmount: req.sendAmount,
      sendCurrency: req.sendCurrency,
      counterCountry: req.counterCountry,
      senderInfo: {
        walletNumber: req.senderInfo.walletNumber,
      },
      receiverInfo: {
        benificaryId: req.receiverInfo.benificaryId,
        relationship: req.receiverInfo.relationship,
        nickname: req.receiverInfo.nickname,
        firstNameMG: req.receiverInfo.firstNameMG,
        lastNameMG: req.receiverInfo.lastNameMG,
        type: req.receiverInfo.type,
        nameInLocalTransfer: req.receiverInfo.nameInLocalTransfer,
        fatherName: req.receiverInfo.fatherName,
        grandFatherName: req.receiverInfo.grandFatherName,
        mobileNumber: req.receiverInfo.mobileNumber,
        country: req.receiverInfo.country,
        currency: req.receiverInfo.currency,
        iban: req.receiverInfo.iban,
        bankCode: req.receiverInfo.bankCode,
        branchCode: req.receiverInfo.branchCode,
        address: req.receiverInfo.address,
        city: req.receiverInfo.city,
        dateOfBirth: req.receiverInfo.dateOfBirth,
        countryOfBirth: req.receiverInfo.countryOfBirth,
        citizenship: req.receiverInfo.citizenship,
        purposeOfTransaction: req.receiverInfo.purposeOfTransaction,
        idType: req.receiverInfo.idType,
        idNumber: req.receiverInfo.idNumber,
        idIssuanceCountry: req.receiverInfo.idIssuanceCountry,
        occupation: req.receiverInfo.occupation,
        intendedUse: req.receiverInfo.intendedUse,
        fieldValues: req.receiverInfo.fieldValues,
      },
      ...req.amlExtraData,
    };
  }

  excuteAMLTrnasactionCheckRes(res: ExcuteAMLTrnasactionCheckResType) {
    const body = res.body;
    const header: APIResponseHeaderType = res.header;
    const httpHeader = res.http_header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        amlSecurityToken: httpHeader.xAmlSecurityToken,
        amlTransactionCheckStatus: body.amlTransactionCheckStatus,
        ...body,
      },
    };
  }

  estimatePriceReq(req: EstimatePriceReqType) {
    return {
      receiveCountry: req.receiveCountry,
      deliveryOption: req.deliveryOption,
      receiveCurrency: req.receiveCurrency,
      receiveAmount: req.receiveAmount,
      promoCode: req.promoCode,
    };
  }

  estimatePriceReqV2(req: EstimatePriceReqTypeV2) {
    return {
      receiveCountry: req.receiveCountry,
      deliveryOption: req.deliveryOption,
      receiveCurrency: req.receiveCurrency,
      sendAmount: req.sendAmount,
      receiveAmount: req.receiveAmount,
      promoCode: req.promoCode,
    };
  }

  estimatePriceRes(res: any): {body: EstimatePriceResType} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        vat: body.vat,
        estimatedExchangeRate: body.estimatedExchangeRate,
        validExchangeRate: body.validExchangeRate,
        sendAmounts: {
          sendAmount: body.sendAmounts.sendAmount,
          sendCurrency: body.sendAmounts.sendCurrency,
          totalSendFees: body.sendAmounts.totalSendFees,
          totalDiscountAmount: body.sendAmounts.totalDiscountAmount,
          totalSendTaxes: body.sendAmounts.totalSendTaxes,
          totalAmountToCollect: body.sendAmounts.totalAmountToCollect,
        },
        receiveAmounts: {
          payoutCurrency: body.receiveAmounts.payoutCurrency,
          totalReceiveFees: body.receiveAmounts.totalReceiveFees,
          totalReceiveTaxes: body.receiveAmounts.totalReceiveTaxes,
          totalReceiveAmount: body.receiveAmounts.totalReceiveAmount,
        },
      },
    };
  }

  estimatePriceResV2(
    res: any
  ): {body: EstimatePriceResTypeV2} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        vat: body.vat,
        estimatedExchangeRate: body.estimatedExchangeRate,
        validExchangeRate: body.validExchangeRate,
        sendAmounts: {
          sendAmount: body.sendAmounts.sendAmount,
          sendCurrency: body.sendAmounts.sendCurrency,
          totalSendFees: body.sendAmounts.totalSendFees,
          totalDiscountAmount: body.sendAmounts.totalDiscountAmount,
          totalSendTaxes: body.sendAmounts.totalSendTaxes,
          totalAmountToCollect: body.sendAmounts.totalAmountToCollect,
          markupFees: body.sendAmounts.markupFees,
        },
        receiveAmounts: {
          payoutCurrency: body.receiveAmounts.payoutCurrency,
          totalReceiveFees: body.receiveAmounts.totalReceiveFees,
          totalReceiveTaxes: body.receiveAmounts.totalReceiveTaxes,
          totalReceiveAmount: body.receiveAmounts.totalReceiveAmount,
          totalReceiveAmountIncludeFees:
            body.receiveAmounts.totalReceiveAmountIncludeFees,
        },
      },
    };
  }

  // duplicated
  // estimatePriceResV2(
  //   res: any,
  // ): {body: EstimatePriceResTypeV2} & APIResponseType {
  //   const body = res.body;
  //   const header = res.header;

  //   const validate = this.validate(header);
  //   if (validate !== null) {
  //     return {
  //       withError: true,
  //       errorCode: validate,
  //       body: null,
  //     };
  //   }
  //   return {
  //     withError: false,
  //     body,
  //   };
  // }

  getMoneyGramRewardsDetailsReq(req: getMoneyGramRewardsDetailsReqType) {
    return req;
  }

  sortRewards(arr) {
    let item_order_ = [
      'NAM355E9E',
      'Lul39FFF',
      'VIU4737C6',
      'Wey823B8F',
      'UBE308401',
      'Noo289401',
      'Go464E15',
      'Hun253B6F',
    ];
    let item_order = [
      'ab4beb0d-6da6-11ee-a996-a8a1590ea707',
      'ab4bf6da-6da6-11ee-a996-a8a1590ea707',
      'ab4bfb72-6da6-11ee-a996-a8a1590ea707',
      'ab4bfdbc-6da6-11ee-a996-a8a1590ea707',
      'ab4bf22b-6da6-11ee-a996-a8a1590ea707',
      'ab4befa4-6da6-11ee-a996-a8a1590ea707',
      'ab4bf926-6da6-11ee-a996-a8a1590ea707',
      'ab4bf488-6da6-11ee-a996-a8a1590ea707',
    ];
    return arr.sort(function (a, b) {
      var A = a['id'],
        B = b['id'];

      if (item_order.indexOf(A) > item_order.indexOf(B)) {
        return 1;
      } else {
        return -1;
      }
    });
  }

  getMoneyGramRewardsDetailsRes(
    res: any
  ): {body: getMoneyGramRewardsDetailsResType} & APIResponseType {
    const body = res.body?.campaign;
    const header = res.header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    let arr_blue = this.sortRewards(body.blueCollarPartners);
    let arr_white = this.sortRewards(body.whiteCollarPartners);

    return {
      withError: false,
      body: {
        description: body.description,
        endDate: body.endDate,
        campaignId: body.id, //campaign id
        name: body.name, //campaign name
        startDate: body.startDate,
        blueCollarMinimumAmount: body.blueCollarMinimumAmount,
        whiteCollarMinimumAmount: body.whiteCollarMinimumAmount,
        blueCollarPartners: arr_blue,
        whiteCollarPartners: arr_white,
      },
    };
  }

  getMoneyGramRewardsRedemptionIDReq(
    req: getMoneyGramRewardsRedemptionIDReqType
  ) {
    return {
      transactionId: req.transactionId,
      mgReferenceNumber: req.mgReferenceNumber,
      tier: req.tier,
    };
  }

  getMoneyGramRewardsRedemptionIDRes(
    res: any
  ): {body: getMoneyGramRewardsRedemptionIDResType} & APIResponseType {
    const body = res.body.moneyGramReward;
    const header = res.header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body,
    };
  }

  additionalInfoDetailRes(res: any): {body: any} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: body.moneygramTransactionAdditionalInformationDetails,
    };
  }

  getAgentIdRes(res: any): {body: any} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: {
        defaultAgentId: body.receiveAgentId,
        agents: body.receiveAgents?.map((v) => ({
          label: i18n.language === 'ar' ? v.nameAr : v.nameEn,
          value: v.receiveAgentId,
        })),
      },
    };
  }

  getMTOAdditionalInfoRes(res: any): {body: any} & APIResponseType {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: body,
    };
  }
}

export default MoneyGramMapping;
