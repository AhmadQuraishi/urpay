// @flow
import i18n from 'i18next';
import moment from 'moment';

import type {
  APIResponseStructureType,
  APIResponseType,
} from 'urpay/utils/types';

import API from 'src/api';

import type {
  AddCardAccountCurrencyReqType,
  CardAuthParamUpdateReqType,
  CardAuthParamUpdateResType,
  CardCancelReqType,
  CardCancelResType,
  CardClaimManageReqType,
  CardClaimManageResType,
  CardClaimsInquiryReqType,
  CardClaimsInquiryResType,
  CardExchangeCurrencyReqType,
  CardIssuanceReqType,
  CardIssuanceResType,
  CardIssuanceValidateReqType,
  CardManageResType,
  CardPendingAuthReqType,
  CardPinManageReqType,
  CardPinManageResType,
  CreditCardStatusUpdateInquiryReqType,
  CreditCardStatusUpdateInquiryResType,
  ExecuteCardLoadReqType,
  ExecuteCardUnLoadReqType,
  ForexRateReqType,
  GetCardAllowedCurrencyReqType,
  getCardEligibilityReqType,
  GetCardEmbossingInfoReqType,
  GetCardEmbossingInfoResType,
  GetCardFeeReqType,
  GetCardFeeResType,
  GetCardsDetailsReqType,
  GetCardsDetailsResType,
  GetCardsListInquiryReqType,
  GetCardsListInquiryResType,
  getUCardTransactionReqType,
  getUCardTransactionResType,
  GetVisaOffersRefReqType,
  GetVisaOffersRefsResType,
  GetVisaOffersReqType,
  GetVisaOffersResType,
  PhysicalCardPrintExecuteReqType,
  PhysicalCardPrintExecuteResType,
  PhysicalCardPrintValidateReqType,
  PhysicalCardPrintValidateResType,
  ValidateCardLoadReqType,
  ValidateCardUnLoadReqType,
} from './cards.types';

let _ = require('lodash');

class CardsMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getCardsDetailsReq(req: GetCardsDetailsReqType): any {
    return {
      CustomerCode: req.customerCode,
    };
  }

  getCardsDetailsRes(
    res: any
  ): {body: GetCardsDetailsResType} & APIResponseType {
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
        accountDetailsList: body.AccountDetailsList?.map((x) => ({
          accountDetails: {
            institutionCode: x.AccountDetails.InstitutionCode,
            accountNumber: x.AccountDetails.AccountNumber,
            currency: {
              currCode: x.AccountDetails.Currency.CurrCode,
              alphaCode: x.AccountDetails.Currency.AlphaCode,
            },
            accountTypeCode: x.AccountDetails.AccountTypeCode,
            classId: x.AccountDetails.ClassId,
            accountStatus: x.AccountDetails.AccountStatus,
            vipFlag: x.AccountDetails.VipFlag,
            blockedAmount: x.AccountDetails.BlockedAmount,
            unclearCredit: x.AccountDetails.UnclearCredit,
            availableBalance: x.AccountDetails.AvailableBalance,
            availableBalanceToSpend: x.AccountDetails.AvailableBalanceToSpend,
            creditLimit: x.AccountDetails.CreditLimit,
            remainingCashLimit: x.AccountDetails.RemainingCashLimit,
            userData1: x.AccountDetails.UserData1,
            userData2: x.AccountDetails.UserData2,
            userData3: x.AccountDetails.UserData3,
            userData: x.AccountDetails.UserData,
            userData5: x.AccountDetails.UserData5,
            priority: x.AccountDetails.Priority,
          },
        })),
        cardDetailsList: body.CardDetailsList?.map((elm) => ({
          cardDetails: {
            responseCardIdentifier: {
              pan: elm.CardDetails.ResponseCardIdentifier?.Pan,
              maskedPan:
                '**' +
                elm.CardDetails.ResponseCardIdentifier?.MaskedPan.slice(-4),
              MaskedPan:
                '**' +
                elm.CardDetails.ResponseCardIdentifier?.MaskedPan.slice(-4),
              vPan: elm.CardDetails.ResponseCardIdentifier?.VPan,
              seqno: elm.CardDetails.ResponseCardIdentifier?.Seqno,
            },
            expiryDate: elm.CardDetails.ExpiryDate,
            renewsOn: elm.CardDetails.ExpiryDate,
            cardDesign: elm.CardDetails.CardDesign,
            effectiveDate: elm.CardDetails.EffectiveDate,
            cardStatus: elm.CardDetails.CardStatus,
            oldPlasticExpiryDate: elm.CardDetails.OldPlasticExpiryDate,
            oldPlasticCardStatus: elm.CardDetails.OldPlasticCardStatus,
            embossingName: elm.CardDetails.EmbossingName,
            title: elm.CardDetails.Title,
            firstName: elm.CardDetails.FirstName,
            lastName: elm.CardDetails.LastName,
            fullName:
              elm.CardDetails.FirstName + ' ' + elm.CardDetails.LastName,
            additional: elm.CardDetails.Additional,
            batchNumber: elm.CardDetails.BatchNumber,
            serviceCode: elm.CardDetails.ServiceCode,
            kinship: elm.CardDetails.Kinship,
            dateOfBirth: elm.CardDetails.DateOfBirth,
            lastActivity: elm.CardDetails.LastActivity,
            lastStatusChangeDate: elm.CardDetails.LastStatusChangeDate,
            activationDate: elm.CardDetails.ActivationDate,
            dateLastIssued: elm.CardDetails.DateLastIssued,
            userData: elm.CardDetails.UserData,
            userData1: elm.CardDetails.UserData1,
            userData2: elm.CardDetails.UserData2,
            userData3: elm.CardDetails.UserData3,
            userData4: elm.CardDetails.UserData4,
            userData5: elm.CardDetails.UserData5,
            memo: elm.CardDetails.Memo,
            cardAuthorizationParameters:
              elm.CardDetails.CardAuthorizationParameters?.map((element) => ({
                position: element.Position,
                value: element.Value,
              })),
            l10NTitle: elm.CardDetails.L10NTitle,
            l10NFirstName: elm.CardDetails.L10NFirstName,
            l10NLastName: elm.CardDetails.L10NLastName,
            PinStatus: elm.CardDetails.PinStatus,
          },
          cardPinDetailsList: elm.CardPinDetailsList?.map((xyz) => ({
            pinTries: xyz.PinTries,
            pinType: xyz.PinType,
            dateSet: xyz.DateSet,
            dateChanged: xyz.DateChanged,
          })),
          cardProduct: {
            institutionCode: elm.CardProduct.InstitutionCode,
            productCode: elm.CardProduct.ProductCode,
            description: elm.CardProduct.Description,
            bin: elm.CardProduct.Bin,
            deniedServices: elm.CardProduct.DeniedServices,
            localeDescriptionsList: elm.CardProduct.LocaleDescriptionsList?.map(
              (asd) => ({
                locale: asd.Locale,
                shortDescription: asd.ShortDescription,
                description: asd.Description,
              })
            ),
          },
          LinkedAccountsList: elm.LinkedAccountsList?.map((xyz) => ({
            Priority: xyz.Priority,
            AccountNumber: xyz.AccountIdentifier.AccountNumber,
          })),
        })),
      },
    };
  }

  getCardsListInquiryReq(req: GetCardsListInquiryReqType): any {
    return {
      ConsumerId: req.consumerId,
    };
  }

  getCardsListInquiryRes(
    res: any
  ): {body: GetCardsListInquiryResType} & APIResponseType {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body:
          validate === API.CONSTANTS.ERRORS.NO_CARDS
            ? {cardDetailsList: []}
            : null,
      };
    }

    return {
      withError: false,
      body: {
        cardsListToken: httpHeader?.cardsToken,
        cardDetailsList: body?.CardDetailsList?.map((x) => ({
          cardDetails: {
            responseCardIdentifier: {
              pan: x.CardDetails.ResponseCardIdentifier.Pan,
              maskedPan:
                '**' + x.CardDetails.ResponseCardIdentifier.MaskedPan.slice(-4),
              vPan: x.CardDetails.ResponseCardIdentifier.VPan,
              seqno: x.CardDetails.ResponseCardIdentifier.Seqno,
              MaskedPan:
                '**' + x.CardDetails.ResponseCardIdentifier.MaskedPan.slice(-4),
            },
            MaskedPan: x.CardDetails.ResponseCardIdentifier.MaskedPan,
            expiryDate: x.CardDetails.ExpiryDate,
            effectiveDate: x.CardDetails.EffectiveDate,
            cardDesign: x.CardDetails.CardDesign,
            cardStatus: x.CardDetails.CardStatus,
            oldPlasticExpiryDate: x.CardDetails.OldPlasticExpiryDate,
            oldPlasticCardStatus: x.CardDetails.OldPlasticCardStatus,
            embossingName: x.CardDetails.EmbossingName,
            title: x.CardDetails.Title,
            firstName: x.CardDetails.FirstName,
            lastName: x.CardDetails.LastName,
            fullName: x.CardDetails.FirstName + ' ' + x.CardDetails.LastName,
            additional: x.CardDetails.Additional,
            batchNumber: x.CardDetails.BatchNumber,
            serviceCode: x.CardDetails.ServiceCode,
            kinship: x.CardDetails.Kinship,
            dateOfBirth: x.CardDetails.DateOfBirth,
            lastActivity: x.CardDetails.LastActivity,
            lastStatusChangeDate: x.CardDetails.LastStatusChangeDate,
            activationDate: x.CardDetails.ActivationDate,
            dateLastIssued: x.CardDetails.DateLastIssued,
            PinStatus: x.CardDetails.PinStatus,
            userData: x.CardDetails.UserData,
            userData1: x.CardDetails.UserData1,
            userData2: x.CardDetails.UserData2,
            userData3: x.CardDetails.UserData3,
            userData4: x.CardDetails.UserData4,
            userData5: x.CardDetails.UserData5,
            memo: x.CardDetails.Memo,
            cardAuthorizationParameters:
              x.CardDetails.CardAuthorizationParameters?.map((elm) => ({
                position: elm.Position,
                value: elm.Value,
              })),
            l10NTitle: x.CardDetails.L10NTitle,
            l10NFirstName: x.CardDetails.L10NFirstName,
            l10NLastName: x.CardDetails.L10NLastName,
          },
          cardPinDetailsList: x.CardPinDetailsList?.map((xyz) => ({
            pinTries: xyz.PinTries,
            pinType: xyz.PinType,
            dateSet: xyz.DateSet,
            dateChanged: xyz.DateChanged,
          })),
          cardProduct: {
            productCode: x.CardProduct.ProductCode,
          },

          accountDetailsList: x.LinkedAccountsList.map((elm) => {
            return _.find(body.AccountDetailsList, (acc) => {
              return (
                acc.AccountDetails.AccountNumber ===
                elm.AccountIdentifier.AccountNumber
              );
            });
          }).map((details) => ({
            accountDetails: {
              availableBalance: details?.AccountDetails.AvailableBalance,
              currency: {
                currCode: details?.AccountDetails.Currency.CurrCode,
                alphaCode: details?.AccountDetails.Currency.AlphaCode,
              },
              priority: x.LinkedAccountsList[0].Priority,
            },
          })),
        })),
        accountDetailsList: body.AccountDetailsList.map((x) => ({
          accountDetails: {
            institutionCode: x.AccountDetails.InstitutionCode,
            accountNumber: x.AccountDetails.AccountNumber,

            currency: {
              currCode: x.AccountDetails.Currency.CurrCode,
              alphaCode: x.AccountDetails.Currency.AlphaCode,
            },
            accountTypeCode: x.AccountDetails.AccountTypeCode,
            classId: x.AccountDetails.ClassId,
            accountStatus: x.AccountDetails.AccountStatus,
            vipFlag: x.AccountDetails.VipFlag,
            blockedAmount: x.AccountDetails.BlockedAmount,
            unclearCredit: x.AccountDetails.UnclearCredit,
            availableBalance: x.AccountDetails.AvailableBalance,
            availableBalanceToSpend: x.AccountDetails.AvailableBalanceToSpend,
            creditLimit: x.AccountDetails.CreditLimit,
            remainingCashLimit: x.AccountDetails.RemainingCashLimit,
            userData1: x.AccountDetails.UserData1,
            userData2: x.AccountDetails.UserData2,
            userData3: x.AccountDetails.UserData3,
            userData4: x.AccountDetails.UserData4,
            userData5: x.AccountDetails.UserData5,
          },
        })),
      },
    };
  }

  getCardFeeReq(req: GetCardFeeReqType): any {
    return {
      CardProductCode: req.cardProductCode,
      FeeCode: req.feeCode,
      Vpan: req.vpan,
    };
  }

  getCardFeeRes(res: any): {body: GetCardFeeResType} & APIResponseType {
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
        responseCardIdentifier: {
          pan: body.ResponseCardIdentifier?.Pan,
          maskedPan: body.ResponseCardIdentifier?.MaskedPan,
          vPan: body.ResponseCardIdentifier?.VPan,
          seqno: body.ResponseCardIdentifier?.Seqno,
        },
        applicableFeeList: body.ApplicableFeeList?.map((elm) => ({
          feeProfileCode: elm.FeeProfileCode,
          feeProfileDescription: elm.FeeProfileDescription,
          feeOperation: {
            feeCode: elm.FeeOperation.FeeCode,
            description: elm.FeeOperation.Description,
            cyclic: elm.FeeOperation.Cyclic,
          },
          description: elm.Description,
          cycleDetails: {
            code: elm.CycleDetails?.Code,
            description: elm.CycleDetails?.Description,
            cycleBase: elm.CycleDetails?.CycleBase,
            cycleMultiplier: elm.CycleDetails?.CycleMultiplier,
            cycleStart: elm.CycleDetails?.CycleStart,
            cycleDay: elm.CycleDetails?.CycleDay,
            cycleMonth: elm.CycleDetails?.CycleMonth,
          },
          feeDateField: elm.FeeDateField,
          feeAmount: elm.FeeAmount,
          supplementaryFeeAmount: elm.SupplementaryFeeAmount,
          SupplementaryVatAmount: elm.SupplementaryVatAmount,
          additionalConditionList: elm.AdditionalConditionList?.map((x) => ({
            conditionCode: x.ConditionCode,
            conditionValue: x.ConditionValue,
          })),
          feeOverrideList: elm.FeeOverrideList?.map((y) => ({
            description: y.Description,
            enabled: y.Enabled,
            priority: y.Priority,
            overrideAmount: y.OverrideAmount,
            overrideSupplementaryAmount: y.OverrideSupplementaryAmount,
            startDate: y.StartDate,
            endDate: y.EndDate,
            applyToAll: y.ApplyToAll,
            feeOverrideScopeList: y.FeeOverrideScopeList.map((l) => ({
              overrideScopeType: l.OverrideScopeType,
              overrideValue: l.OverrideValue,
            })),
          })),
        })),
      },
    };
  }

  getCardsEmbossingInfosReq(req: GetCardEmbossingInfoReqType): any {
    return {
      CustomerCode: req.customerCode,
      Vpan: req.vpan,
      SequenceNumber: req.sequenceNumber,
      ExpiryDate: req.expiryDate,
    };
  }

  getCardsEmbossingInfosRes(
    res: any
  ): {body: GetCardEmbossingInfoResType} & APIResponseType {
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
        track1: body.Track1,
        track2: body.Track2,
        track3: body.Track3,
        emvTrack1: body.EmvTrack1,
        emvTrack2: body.EmvTrack2,
        clearPan: body.ClearPan,
        pinBlock: body.PinBlock,
        cvv: body.Cvv,
        cvv2: body.Cvv2,
        iCvv: body.iCvv,
        pvv: body.Pvv,
      },
    };
  }

  cardManageRes(res: any): {body: CardManageResType} & APIResponseType {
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
        customerDetails: {
          customerCode: body.CustomerDetails?.CustomerCode,
          idNumber: body.CustomerDetails?.IdNumber,
          typeId: body.CustomerDetails?.TypeId,
          preferredLanguage: body.CustomerDetails?.preferredLanguage,
          externalCustomerCode: body.CustomerDetails?.ExternalCustomerCode,
          title: body.CustomerDetails?.Title,
          firstName: body.CustomerDetails.FirstName,
          lastName: body.CustomerDetails.LastName,
          dateOfBirth: body.CustomerDetails.DateOfBirth, //date
          userData1: body.CustomerDetails.UserData1,
          userData2: body.CustomerDetails.UserData2,
          userData3: body.CustomerDetails.UserData3,
          userData4: body.CustomerDetails.UserData4,
          customerSegment: body.CustomerDetails.CustomerSegment,
        },
        accountDetailsList: body.AccountDetailsList?.map((elm) => ({
          institutionCode: elm.InstitutionCode,
          accountNumber: elm.AccountNumber,
          currency: {
            currCode: elm.Currency.CurrCode,
            alphaCode: elm.Currency.AlphaCode,
          },
          accountTypeCode: elm.AccountTypeCode,
          classId: elm.ClassId,
          accountStatus: elm.AccountStatus,
          vipFlag: elm.VipFlag,
          blockedAmount: elm.BlockedAmount,
          unclearCredit: elm.UnclearCredit,
          availableBalance: elm.AvailableBalance,
          availableBalanceToSpend: elm.AvailableBalanceToSpend,
          creditLimit: elm.CreditLimit,
          remainingCashLimit: elm.RemainingCashLimit,
          userData1: elm.UserData1,
          userData2: elm.UserData2,
          userData3: elm.UserData3,
          userData4: elm.UserData4,
          userData5: elm.UserData5,
        })),
        cardDetailsList: body.CardDetailsList?.map((x) => ({
          cardDetails: {
            responseCardIdentifier: {
              maskedPan: x.CardDetails.ResponseCardIdentifier.MaskedPan,
              vPan: x.CardDetails.ResponseCardIdentifier.VPan,
              seqno: x.CardDetails.ResponseCardIdentifier.Seqno,
            },
            expiryDate: x.CardDetails.ExpiryDate, //date
            effectiveDate: x.CardDetails.EffectiveDate, //date
            cardStatus: x.CardDetails.CardStatus,
            oldPlasticExpiryDate: x.CardDetails.OldPlasticExpiryDate, //date
            oldPlasticCardStatus: x.CardDetails.OldPlasticCardStatus,
            embossingName: x.CardDetails.EmbossingName,
            title: x.CardDetails.Title,
            firstName: x.CardDetails.FirstName,
            lastName: x.CardDetails.LastName,
            additional: x.CardDetails.Additional,
            batchNumber: x.CardDetails.BatchNumber,
            serviceCode: x.CardDetails.ServiceCode,
            kinship: x.CardDetails.Kinship,
            dateOfBirth: x.CardDetails.DateOfBirth, //date
            lastActivity: x.CardDetails.LastActivity, //date
            lastStatusChangeDate: x.CardDetails.LastStatusChangeDate, //date
            activationDate: x.CardDetails.ActivationDate, //date
            dateLastIssued: x.CardDetails.DateLastIssued, //date
            userData: x.CardDetails.UserData,
            userData1: x.CardDetails.UserData1,
            userData2: x.CardDetails.UserData2,
            userData3: x.CardDetails.UserData3,
            userData4: x.CardDetails.UserData4,
            userData5: x.CardDetails.UserData5,
            memo: x.CardDetails.Memo,
            cardAuthorizationParameters:
              x.CardDetails.CardAuthorizationParameters?.map((x) => ({
                position: x.Position,
                value: x.Value,
              })),
            l10NTitle: x.CardDetails.L10NTitle,
            l10NFirstName: x.CardDetails.L10NFirstName,
            l10NLastName: x.CardDetails.L10NLastName,
          },
          cardPinDetailsList: x.CardPinDetailsList?.map((xyz) => ({
            pinTries: xyz.PinTries,
            pinType: xyz.PinType,
            dateSet: xyz.DateSet,
            dateChanged: xyz.DateChanged,
          })),
          cardProduct: {
            institutionCode: x.CardProduct.InstitutionCode,
            productCode: x.CardProduct.ProductCode,
            description: x.CardProduct.Description,
            bin: x.CardProduct.Bin,
            deniedServices: x.CardProduct.DeniedServices?.map((el) => ({el})),
            localeDescriptionsList: x.CardProduct.LocaleDescriptionsList?.map(
              (y) => ({
                locale: y.Locale,
                shortDescription: y.ShortDescription,
                description: y.Description,
              })
            ),
          },
        })),
      },
    };
  }

  cardCancelReq(req: CardCancelReqType): any {
    return {
      UserId: req.UserId,
      CustomerId: req.CustomerId,
      CardType: req.CardType,
      VPAN: req.VPAN,
      CancelationReason: req.CancelationReason,
    };
  }

  cardCancelRes(res: any): {body: CardCancelResType} & APIResponseType {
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
      body: {},
    };
  }

  cardClaimManageReq(req: CardClaimManageReqType): any {
    return {
      OperationMode: req.OperationMode,
      CardIdentifier: {
        // Pan: req.CardIdentifier.Pan,
        Vpan: req.CardIdentifier.Vpan,
        // SequenceNumber: req.CardIdentifier.SequenceNumber || undefined,
        // ExpiryDate: req.CardIdentifier.ExpiryDate || undefined,
      },
      AccountIdentifier: {
        AccountNumber: req.AccountIdentifier.AccountNumber || undefined,
        InstitutionCode: req.AccountIdentifier.InstitutionCode || undefined,
        // Currency: {
        //   CurrCode: req.AccountIdentifier.Currency.CurrCode || undefined,
        //   AlphaCode: req.AccountIdentifier.Currency.AlphaCode || undefined,
        // },
        // UniqueId: req.AccountIdentifier.UniqueId || undefined,
      },
      TlogId: req.TlogId,
      // ClaimId: req.ClaimId || undefined,
      NewClaimStatus: req.NewClaimStatus,
      ClaimAmount: {
        Amount: req.ClaimAmount.Amount,
        Currency: {
          CurrCode: req.ClaimAmount.Currency.CurrCode,
          AlphaCode: req.ClaimAmount.Currency.AlphaCode,
        },
      },
      ClaimReason: req.ClaimReason,
      UserMemo: {
        UserName: req.UserMemo.UserName,
        Memo: req.UserMemo.Memo,
        ExternalReference: req.UserMemo.ExternalReference,
      },
      Channel: req.Channel,
      AmountFlag: req.AmountFlag,
      ClaimType: req.ClaimType,

      CreditCustomer: req.CreditCustomer,
    };
  }

  cardClaimManageRes(
    res: any
  ): {body: CardClaimManageResType} & APIResponseType {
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
        ClaimId: body.ClaimId,
      },
    };
  }

  cardClaimsInquiryReq(req: CardClaimsInquiryReqType): any {
    return {
      cardId: req.cardId,
      customerCode: req.customerCode,
      claimId: req.claimId,
      TlogId: req.TlogId,
      claimReason: req.claimReason,
      claimStatus: req.claimStatus,
    };
  }

  cardClaimsInquiryRes(
    res: any
  ): {body: CardClaimsInquiryResType} & APIResponseType {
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
      body: body.map((outerElement) => ({
        claimId: outerElement.ClaimId,
        TlogId: outerElement.TlogId,
        ClaimStatus: outerElement.ClaimStatus,
        ResponseCardIdentifier: {
          MaskedPan: outerElement.ResponseCardIdentifier.MaskedPan,
          VPan: outerElement.ResponseCardIdentifier.VPan,
          Seqno: outerElement.ResponseCardIdentifier.Seqno,
        },
        TransactionDetails: {
          TlogId: outerElement.TransactionDetails.TlogId,
          stan: outerElement.TransactionDetails.Stan,
          retreivalReferenceNumber:
            outerElement.TransactionDetails.RetreivalReferenceNumber,
          responseCardIdentifier: {
            MaskedPan: outerElement.TransactionDetails,
            VPan: outerElement.TransactionDetails.ResponseCardIdentifier.VPan,
            seqno: outerElement.TransactionDetails.ResponseCardIdentifier.Seqno,
          },
          cardAcceptorLocation:
            outerElement.TransactionDetails.CardAcceptorLocation,
          mcc: outerElement.TransactionDetails.Mcc,
          acquirerCountry: outerElement.TransactionDetails.AcquirerCountry,
          acquirerCountryDetails: {
            isoCode:
              outerElement.TransactionDetails.AcquirerCountryDetails.IsoCode,
            alpha3:
              outerElement.TransactionDetails.AcquirerCountryDetails.Alpha3,
            alpha2:
              outerElement.TransactionDetails.AcquirerCountryDetails.Alpha2,
            // defaultCurrency: {
            //   currCode:
            //     outerElement.TransactionDetails.AcquirerCountryDetails
            //       .DefaultCurrency.CurrCode,
            //   alphaCode:
            //     outerElement.TransactionDetails.AcquirerCountryDetails
            //       .DefaultCurrency.AlphaCode,
            // },
            description:
              outerElement.TransactionDetails.AcquirerCountryDetails.Description?.map(
                (element) => ({
                  language: element.Language,
                  description: element.Description,
                })
              ),
          },
          transmissionDate: outerElement.TransactionDetails.TransmissionDate,
          transmissionTime: outerElement.TransactionDetails.TransmissionTime,
          dateLocal: outerElement.TransactionDetails.DateLocal,
          timeLocal: outerElement.TransactionDetails.TimeLocal,
          transactionStatus: outerElement.TransactionDetails.TransactionStatus,
          transactionAmount: {
            amount: outerElement.TransactionDetails.TransactionAmount.Amount,
            currency: {
              currCode:
                outerElement.TransactionDetails.TransactionAmount.Currency
                  .CurrCode,
              alphaCode:
                outerElement.TransactionDetails.TransactionAmount.Currency
                  .AlphaCode,
            },
          },
          billingAmount: {
            amount: outerElement.TransactionDetails.BillingAmount.Amount,
            currency: {
              currCode:
                outerElement.TransactionDetails.BillingAmount.Currency.CurrCode,
              alphaCode:
                outerElement.TransactionDetails.BillingAmount.Currency
                  .AlphaCode,
            },
          },
          actionCode: outerElement.TransactionDetails.ActionCode,
          responseCode: outerElement.TransactionDetails.ResponseCode,
          systemDate: outerElement.TransactionDetails.SystemDate,
          messageClass: outerElement.TransactionDetails.MessageClass,
          transctionCode: outerElement.TransactionDetails.TransctionCode,
          cardAcceptorId: outerElement.TransactionDetails.CardAcceptorId,
          cardAcceptorName: outerElement.TransactionDetails.CardAcceptorName,
          cardAcceptorCity: outerElement.TransactionDetails.CardAcceptorCity,
          approvalCode: outerElement.TransactionDetails.ApprovalCode,
          acquirerId: outerElement.TransactionDetails.AcquirerId,
          originalTransmissionDate:
            outerElement.TransactionDetails.OriginalTransmissionDate,
          originalTransmissionTime:
            outerElement.TransactionDetails.OriginalTransmissionTime,
          originalMessageClass:
            outerElement.TransactionDetails.OriginalMessageClass,
          rejectionReason: outerElement.TransactionDetails.RejectionReason,
          accountNumber: outerElement.TransactionDetails.AccountNumber,
          commissionAmount: {
            amount: outerElement.TransactionDetails.commissionAmount,
            currency: {
              currCode: outerElement.TransactionDetails.commissionAmount,
              alphaCode: outerElement.TransactionDetails.commissionAmount,
            },
          },
          pending: outerElement.TransactionDetails.Pending,
          rejectionDebugText:
            outerElement.TransactionDetails.RejectionDebugText,
        },
      })),
    };
  }

  CardAuthParamUpdateReq(req: CardAuthParamUpdateReqType): any {
    return {
      CardIdentifier: {
        Vpan: req.Vpan,
        SequenceNumber: 0,
        ExpiryDate: req.ExpiryDate,
      },
      AuthParamPosition: req.AuthParamPosition,
      AuthParamValue: req.AuthParamValue,
      Description: req.Description,
    };
  }

  CardAuthParamUpdateRes(
    res: any
  ): {body: CardAuthParamUpdateResType} & APIResponseType {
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
      body: {},
    };
  }

  cardPinManageReq(req: CardPinManageReqType): any {
    return {
      Vpan: req.vPan,
      ExpiryDate: req.expiryDate,
      OldPin: req.oldPin,
      NewPin: req.newPin,
      CustomerCode: req.customerCode,
    };
  }

  cardPinManageRes(res: any): {body: CardPinManageResType} & APIResponseType {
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
      body: {},
    };
  }

  cardIssuanceReq(req: CardIssuanceReqType): any {
    return {
      UserId: req.userId,
      WalletNumber: req.walletNumber,
      CardProduct: req.cardProduct,
      NewPin: req.NewPin,
      CardType: req.cardType,
      EmbossingName: req.embossingName,
      ProductColor: req.productColor,
      ApplicationAddress: {
        AddressLine1: req?.applicationAddress?.addressLine1,
        AddressLine2: req?.applicationAddress?.addressLine2,
        AddressLine3: req?.applicationAddress?.addressLine3,
        AddressLine4: req?.applicationAddress?.addressLine4,
        AddressLine5: req?.applicationAddress?.addressLine5,
        directions: req?.applicationAddress?.directions,
        City: req?.applicationAddress?.city || 'Riyadh',
        PostalCode: req?.applicationAddress?.postalCode,
        province: req?.applicationAddress?.province,
        territory: req?.applicationAddress?.territory,
        state: req?.applicationAddress?.state,
        region: req?.applicationAddress?.region,
        county: req?.applicationAddress?.county,
        Country: req?.applicationAddress?.country || '682',
        PoBox: req?.applicationAddress?.PoBox,
        AddressRole: req?.applicationAddress?.addressRole ||0,
      },
    };
  }

  cardIssuanceRes(res: any): {body: CardIssuanceResType} & APIResponseType {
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
      body: {
        CardDetails: {
          ResponseCardIdentifier: {
            Pan: body.CardDetails.ResponseCardIdentifier.Pan,
            MaskedPan: body.CardDetails.ResponseCardIdentifier.MaskedPan,
            VPan: body.CardDetails.ResponseCardIdentifier.VPan,
            Seqno: body.CardDetails.ResponseCardIdentifier.Seqno,
          },
          ExpiryDate: body.CardDetails.ExpiryDate,
          EffectiveDate: body.CardDetails.EffectiveDate,
          CardStatus: body.CardDetails.CardStatus,
          OldPlasticExpiryDate: body.CardDetails.OldPlasticExpiryDate,
          OldPlasticCardStatus: body.CardDetails.OldPlasticCardStatus,
          EmbossingName: body.CardDetails.EmbossingName,
          Title: body.CardDetails.Title,
          FirstName: body.CardDetails.FirstName,
          LastName: body.CardDetails.LastName,
          Additional: body.CardDetails.Additional,
          BatchNumber: body.CardDetails.BatchNumber,
          ServiceCode: body.CardDetails.ServiceCode,
          Kinship: body.CardDetails.Kinship,
          DateOfBirth: body.CardDetails.DateOfBirth,
          LastActivity: body.CardDetails.LastActivity,
          LastStatusChangeDate: body.CardDetails.LastStatusChangeDate,
          ActivationDate: body.CardDetails.ActivationDate,
          DateLastIssued: body.CardDetails.DateLastIssued,
          UserData: body.CardDetails.UserData,
          UserData1: body.CardDetails.UserData1,
          UserData2: body.CardDetails.UserData2,
          UserData3: body.CardDetails.UserData3,
          UserData4: body.CardDetails.UserData4,
          UserData5: body.CardDetails.UserData5,
          Memo: body.CardDetails.Memo,
          CardAuthorizationParameters:
            body.CardDetails.CardAuthorizationParameters?.map((element) => ({
              Position: element.Position,
              Value: element.Value,
            })),
          L1numberNTitle: body.CardDetails.L10NTitle,
          L1numberNFirstName: body.CardDetails.L10NFirstName,
          L1numberNLastName: body.CardDetails.L10NLastName,
        },
        cardPinDetailsList: body.CardPinDetailsList?.map((xyz) => ({
          pinTries: xyz.PinTries,
          pinType: xyz.PinType,
          dateSet: xyz.DateSet,
          dateChanged: xyz.DateChanged,
        })),
      },
    };
  }

  cardIssuanceValidateReq(req: CardIssuanceValidateReqType): any {
    return {
      cardProduct: req.cardProduct,
      cardType: req.cardType,
      consumerId: req.consumerId,
      embossingName: req.embossingName,
      transactionRequestType: req.txnRequestType,
      walletNumber: req.walletNumber,
    };
  }

  creditCardStatusUpdateInquiryRes(
    res: any
  ): {body: CreditCardStatusUpdateInquiryResType} & APIResponseType {
    return {
      body: res,
    };
  }

  creditCardStatusUpdateInquiryReq(
    req: CreditCardStatusUpdateInquiryReqType
  ): any {
    return {
      CardIdentifier: {
        Vpan: req.CardIdentifier.Vpan,
        SequenceNumber: req.CardIdentifier.SequenceNumber,
        ExpiryDate: req.CardIdentifier.ExpiryDate,
      },
      NewStatus: req.NewStatus,
      ForceUpdate: false,
      User: req.User,
      Description: req.Description,
      RequestSource: req.RequestSource,
      UpdateAllCards: req.UpdateAllCards,
      LockStatus: req.LockStatus,
    };
  }

  forexRateReq(req: ForexRateReqType) {
    return {
      institutionCode: req.code || '0001',
      sourceAmount: req.sourceAmount,
      sourceCurrency: req.sourceCurrency,
      destinationCurrency: req.destinationCurrency,
    };
  }

  forexRateRes(res) {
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
        sourceAmount: body.SourceAmount.Amount,
        sourceCurrency: body.SourceAmount.Currency.AlphaCode,
        sourceCurrencyCode: body.SourceAmount.Currency.CurrCode,
        destinationAmount: body.DestinationAmount.Amount,
        destinationCurrency: body.DestinationAmount.Currency.AlphaCode,
        destinationCurrencyCode: body.DestinationAmount.Currency.CurrCode,
      },
    };
  }

  validateCardLoadReq(req: ValidateCardLoadReqType) {
    return {
      // UserId: req.userId,
      // TargetCardVPAN: req.targetVpan,
      // SourceWalletNumber: req.sourceWalletNum,
      // TargetAmount: req.targetAmt,
      // TargetCurrency: {
      //     CurrCode: req.targetCurrencyCode,
      //     AlphaCode: req.targetCurrencyAlpha,
      // },
      targetCardVPAN: req.targetCardVPAN,
      sourceWalletNumber: req.sourceWalletNumber,
      targetAmount: {
        currency: req.targetAmount.currency,
        value: req.targetAmount.value,
      },
      transactionRequestType: req.transactionRequestType,
      AccountNumber: req.accountNumber,
    };
  }

  validateCardLoadRes(res) {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: body,
      };
    }
    return {
      withError: false,
      body: {
        xVerificationToken: httpHeader.xVerificationToken,
        feeAmount: {
          currency: body.feeAmount.currency,
          value: body.feeAmount.value || 0,
        },
        vatAmount: {
          currency: body.vatAmount?.currency,
          value: body.vatAmount?.value || 0,
        },
        exchangeRate: body.exchangeRate,
        sourceAmount: {
          currency: body.sourceAmount?.currency,
          value: body.sourceAmount?.value,
        },
      },
    };
  }

  executeCardLoadReq(req: ExecuteCardLoadReqType) {
    return {
      targetCardVPAN: req.targetCardVPAN,
      sourceWalletNumber: req.sourceWalletNumber,
      targetAmount: {
        currency: req.targetAmount.currency,
        value: req.targetAmount.value,
      },
      transactionRequestType: req.transactionRequestType,
      AccountNumber: req.accountNumber,
    };
  }

  executeCardLoadRes(res) {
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
      body: {},
    };
  }

  validateCardUnLoadReq(req: ValidateCardUnLoadReqType) {
    return {
      sourceCardVPAN: req.sourceCardVPAN,
      targetWallet: req.targetWallet,
      sourceAmount: {
        currency: req.sourceAmount.currency,
        value: req.sourceAmount.value,
      },
      transactionRequestType: req.transactionRequestType,
      AccountNumber: req.AccountNumber,
    };
  }

  validateCardUnLoadRes(res) {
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
        xVerificationToken: httpHeader.xVerificationToken,
        targetAmount: {
          currency: body.targetAmount.currency,
          value: body.targetAmount.value,
        },
        exchangeRate: body.exchangeRate,
        feeAmount: {
          currency: body.feeAmount?.currency,
          value: body.feeAmount?.value || 0,
        },
        vatAmount: {
          currency: body.vatAmount?.currency,
          value: body.vatAmount?.value || 0,
        },
      },
    };
  }

  executeCardUnLoadReq(req: ExecuteCardUnLoadReqType) {
    return {
      sourceCardVPAN: req.sourceCardVPAN,
      targetWallet: req.targetWallet,
      sourceAmount: {
        currency: req.sourceAmount.currency,
        value: req.sourceAmount.value,
      },
      targetAmount: {
        currency: req.targetAmount.currency,
        value: req.targetAmount.value,
      },
      transactionRequestType: req.transactionRequestType,
      AccountNumber: req.accountNumber,

      // UserId: req.userId,
      // SourceCardVPAN: req.sourceVpan,
      // TargetWalletNumber: req.targetWallet,
      // SourceAmount: req.sourceAmt,
      // SourceCurrency: {
      //     CurrCode: req.sourceCurrencyCode,
      //     AlphaCode: req.sourceCurrency,
      // },
      // TargetAmount: req.targetAmount,
      // TargetCurrency: {
      //     CurrCode: req.targetCurrencyCode,
      //     AlphaCode: req.targetCurrency,
      // },
      // TransactionRequestType: req.txnRequestType,
    };
  }

  executeCardUnLoadRes(res) {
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
      body: {},
    };
  }

  cardExchangeCurrencyReq(req: CardExchangeCurrencyReqType) {
    return {
      Action: req.type === 'validate' ? 'V' : 'P',
      Vpan: req.vpan,
      CustomerCode: req.consumerId,
      FromAccountCurrency: {
        AlphaCode: req.fromCurrency,
      },
      ToAccountCurrency: {
        AlphaCode: req.toCurrency,
      },
      TransferAmount: req.amount,
      Description: req.description,
      ItemSource: 'CORTEX',
      ItemReferenceCode: new Date().getTime(),
    };
  }

  cardExchangeCurrencyRes(res) {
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

  addCardAccountCurrencyReq(req: AddCardAccountCurrencyReqType) {
    return {
      Vpan: req.vpan,
      AddedCurrency: req.addedCurrency,
      WalletNumber: req.walletNumber,
      WalletCurrency: req.walletCurrency,
    };
  }

  addCardAccountCurrencyRes(res) {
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

  getCardAllowedCurrencyReqType(req: GetCardAllowedCurrencyReqType) {
    return {
      Vpan: req.vpan,
    };
  }

  getCardAllowedCurrencyResType(res) {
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
        currenciesList: body.currencyAndFeesDetailsList.map((currency) => {
          return {
            code: currency.Currency?.AlphaCode,
            feeAmount: currency.FeeAmount?.Amount,
            feeCurrency: currency.FeeAmount?.Currency?.AlphaCode,
            vatAmount: currency?.VatAmount?.Amount,
            vatCurrency: currency?.VatAmount?.Currency?.AlphaCode,
          };
        }),
      },
    };
  }

  cardPendingAuthReq(req: CardPendingAuthReqType) {
    return {
      vpan: req.vpan,
      walletNumber: req.walletNumber,
      customerCode: req.customerCode,
      authorizationSearchLevel: req.authorizationSearchLevel,
      dateFrom: req.dateFrom,
      dateTo: req.dateTo,
      minimumTransactionAmount: req.minimumTransactionAmount,
      maximumTransactionAmount: req.maximumTransactionAmount,
      currency: req.currency,
      approvalCode: req.approvalCode,
      transactionType: req.transactionType,
      transactionRequestType: req.transactionRequestType,
      limit: req.limit,
      offset: req.offset,
    };
  }

  cardPendingAuthRes(res) {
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
        transactionsCount: body.transactionsCount,
        transactions: body.transactions.map((elm) => ({
          acquirerCountry: elm.acquirerCountry,
          amount: {
            currency: elm.amount.currency,
            value: elm.amount.value,
          },
          cashbackDetails: {
            cashbackAmount: {
              currency: elm.cashbackDetails?.cashbackAmount?.currency,
              value: elm.cashbackDetails?.cashbackAmount?.value,
            },
            cashbackPercentage: elm.cashbackDetails?.cashbackPercentage,
          },
          externalTransactionId: elm.externalTransactionId,
          maskedPAN: '**' + elm.maskedPAN.slice(-4),
          merchantName: elm.merchantName,
          transactionDateAndTime: moment(elm.transactionDateAndTime),
          timeFormat:
            moment().diff(moment(elm.transactionDateAndTime), 'days') > 0
              ? moment(elm.transactionDateAndTime)
                  .locale('en')
                  .format('hh:mm A')
              : moment(elm.transactionDateAndTime).fromNow(),
          transactionReferenceId: elm.transactionReferenceId,
          transactionRequestType: elm.transactionRequestType,
        })),
      },
    };
  }

  getCardEligibilityReq(req: getCardEligibilityReqType) {}

  getCardEligibilityRes(res) {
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
        cards: body.cards.map((elm) => ({
          cardProduct: elm.cardProduct,
          cardType: elm.cardType,
          eligibleCount: elm.eligibleCount,
          disableReason: elm.disableReason,
          waitingExpiryDate: elm.waitingExpiryDate,
        })),
      },
    };
  }

  getVisaOffersReq(req: GetVisaOffersReqType) {
    return {
      start_index: req.start_index,
      max_offers: req.max_offers,
      category: req.category,
      promoting_country: req.promoting_country,
    };
  }

  getVisaOffersRes(
    res: any
  ): {body: GetVisaOffersResType | null} & APIResponseType {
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
        offers: body.Offers.map((offer) => {
          const isOnline = _.find(offer.promotionChannelList, {key: 3}); //key 3 === online
          const isInStore = _.find(offer.promotionChannelList, {key: 5}); //key 5 === in-store
          const Reg = new RegExp(
            'https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+.~#?&//=]*)'
          );
          const web = offer?.redemptionUrl.match(Reg);
          return {
            id: offer.offerId,
            backgroundUrl:
              offer.merchantList[0]?.merchantImages[0]?.fileLocation,
            merchantName: offer.merchantList[0]?.merchant,
            offerType: offer?.offerType[0]?.value.replace(
              '$$',
              offer?.offerType[0]?.key
            ),
            to: moment(
              ('0' + offer.validityToDay).slice(-2) +
                '-' +
                ('0' + offer.validityToMonth).slice(-2) +
                '-' +
                offer.validityToYear,
              'DD-MM-YYYY'
            ).utc(false),
            //this is to add leading zero in case the day or month is less than 10
            validity:
              ('0' + offer.validityToDay).slice(-2) +
              '.' +
              ('0' + offer.validityToMonth).slice(-2) +
              '.' +
              offer.validityToYear,
            promoCode: offer?.redemptionCode,
            isOnline: !!isOnline,
            isInStore: !!isInStore,
            location: {
              lat: offer?.merchantList[0]?.merchantAddress[0]?.latitude,
              long: offer?.merchantList[0]?.merchantAddress[0]?.longitude,
            },
            logoUrl: 'VisaPin',
            offerTitle: offer.offerTitle,
            bodyText: offer?.offerCopy?.text,
            merchantType: offer?.offerShortDescription?.text,
            website: web ? web[0] : null,
            howToRedeem: `${offer?.fAQs.text}`,
            termsAndCondition: `${offer?.visaTerms?.text}\n${offer?.merchantTerms?.text}`,
          };
        }),

        length: body?.TotalFoundResults || 0,
        ReturnedResults: body?.ReturnedResults,
        StartIndex: body?.StartIndex,
        TotalFoundResults: body.TotalFoundResults,
      },
    };
  }

  getVisaOffersRefsReq(req: GetVisaOffersRefReqType) {
    return {languages: req.lang === 'ar' ? 7 : 1};
  }

  getVisaOffersRefsRes(
    res: any
  ): {body: GetVisaOffersRefsResType | null} & APIResponseType {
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
    let countries = [];
    body?.region_country?.forEach((region) => {
      const mappedCountries = region?.countries?.map((country) => {
        const label_en = _.find(country?.translations, {languageId: 1})?.value;
        const label_ar = _.find(country?.translations, {languageId: 7})?.value;
        return {
          value: country?.key,
          label: (i18n.language === 'ar' ? label_ar : label_en) || label_en,
        };
      });
      countries = _.concat(countries, mappedCountries);
    });
    const mappedResult = body?.category_subcategory?.map((item) => {
      const label_en = _.find(item.translations, {languageId: 1})?.value;
      const label_ar = _.find(item.translations, {languageId: 7})?.value;
      return {
        label_ar: label_ar,
        label_en: label_en,
        value: item.value,
        icon: null,
        key: item.key,
      };
    });

    return {
      withError: false,
      body: {Refs: mappedResult, countries: countries},
    };
  }

  getUCardTransactionReq(req: getUCardTransactionReqType) {
    return {
      cardId: req?.cardId,
      InstitutionName: req?.InstitutionName,
      pageSize: req?.pageSize,
      pageNumber: req?.pageNumber,
    };
  }

  getUCardTransactionRes(res: getUCardTransactionResType) {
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
      body: body,
    };
  }

  physicalCardPrintValidateReq(req: PhysicalCardPrintValidateReqType) {
    const fields = {
      cardProduct: req.cardProduct,
      walletNumber: req.walletNumber,
    };
    if (req.feesAmount.value) {
      fields.feesAmount = {
        currency: req.feesAmount.currency,
        value: req.feesAmount.value,
      };
    }
    if (req.vatAmount.value) {
      fields.vatAmount = {
        currency: req.vatAmount.currency,
        value: req.vatAmount.value,
      };
    }
    return fields;
  }

  physicalCardPrintValidateRes(res: PhysicalCardPrintValidateResType) {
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
      header,
      body,
    };
  }

  physicalCardPrintExecuteReq(req: PhysicalCardPrintExecuteReqType) {
    return {
      cardProduct: req.cardProduct,
      externalTransactionId: req.externalTransactionId,
      feesAmount: req.feesAmount.value
        ? {
            currency: req.feesAmount.currency,
            value: req.feesAmount.value,
          }
        : undefined,
      vatAmount: req.vatAmount.value
        ? {
            currency: req.vatAmount.currency,
            value: req.vatAmount.value,
          }
        : undefined,
      vpan: req.vpan,
      walletNumber: req.walletNumber,
      ApplicationAddress: {
        AddressLine1: req?.applicationAddress?.addressLine1,
        AddressLine2: req?.applicationAddress?.addressLine2,
        AddressLine3: req?.applicationAddress?.addressLine3,
        AddressLine4: req?.applicationAddress?.addressLine4,
        AddressLine5: req?.applicationAddress?.addressLine5,
        directions: req?.applicationAddress?.directions,
        City: req?.applicationAddress?.city || 'Riyadh',
        PostalCode: req?.applicationAddress?.postalCode,
        province: req?.applicationAddress?.province,
        territory: req?.applicationAddress?.territory,
        state: req?.applicationAddress?.state,
        region: req?.applicationAddress?.region,
        county: req?.applicationAddress?.county,
        Country: req?.applicationAddress?.country || '682',
        PoBox: req?.applicationAddress?.PoBox,
        AddressRole: req?.applicationAddress?.addressRole ||0,
      },
    };
  }

  physicalCardPrintExecuteRes(res: PhysicalCardPrintExecuteResType) {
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

  authorizeNFCRes(res: any) {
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

    API.setHeaderData({NFCActiveToken: res.http_header.NFCActiveToken});
    return {
      withError: false,
      body,
    };
  }

  apiResponseHandler(res: any): any {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body,
      };
    }

    return {
      withError: false,
      body,
      header,
    };
  }
}

export default CardsMapping;
