// @flow
import type { APIResponseType } from "../util/types";

export interface CardsInterface {
  getCardsDetails(req: GetCardsDetailsReqType): Promise<{ body: GetCardsDetailsResType } & APIResponseType>,

  getCardsListInquiry(req: GetCardsListInquiryReqType): Promise<{ body: GetCardsListInquiryResType } & APIResponseType>,

  //getCardFee(req: GetCardFeeReqType): Promise<{ body: GetCardFeeResType } & APIResponseType>,
  cardCancel(req: CardCancelReqType): Promise<{ body: CardCancelResType } & APIResponseType>,

  cardClaimManage(req: CardClaimManageReqType): Promise<{ body: CardClaimManageResType } & APIResponseType>,

  cardClaimsInquiry(req: CardClaimsInquiryResType): Promise<{ body: CardClaimsInquiryResType } & APIResponseType>,

}

export type GetCardsDetailsReqType = {
  cardId: string,
  customerCode?: string
}

export type GetCardsDetailsResType = {
  accountDetailsList: {
    accountDetails: {
      institutionCode: string, accountNumber: string,
      currency: {
        currCode: string,
        alphaCode: string
      },
      accountTypeCode: string,
      classId: number,
      accountStatus: string,
      vipFlag: number,
      blockedAmount: number,
      unclearCredit: number,
      availableBalance: number,
      availableBalanceToSpend: number,
      creditLimit: number,
      remainingCashLimit: number,
      userData1: string,
      userData2: string,
      userData3: string,
      userData: string,
      userData5: string
    }
  }[],
  cardDetailsList:
    {
      cardDetails: {
        responseCardIdentifier: {
          pan: string,
          maskedPan: string,
          vPan: string,
          seqno: number
        },
        expiryDate: "2021-02-03",
        effectiveDate: "2021-02-03",
        cardStatus: string,
        oldPlasticExpiryDate: "2021-02-03",
        oldPlasticCardStatus: string,
        embossingName: string,
        title: string,
        firstName: string,
        lastName: string,
        additional: boolean,
        batchNumber: 0,
        serviceCode: string,
        kinship: string,
        dateOfBirth: "2021-02-03",
        lastActivity: "2021-02-03T11:19:22.185Z",
        lastStatusChangeDate: "2021-02-03",
        activationDate: "2021-02-03",
        dateLastIssued: "2021-02-03",
        PVV: string,
        userData: string,
        userData1: string,
        userData2: string,
        userData3: string,
        userData4: string,
        userData5: string,
        memo: string,
        cardAuthorizationParameters:
          {
            position: number,
            value: string
          }[],
        l10NTitle: string,
        l10NFirstName: string,
        l10NLastName: string
      },
      cardPinDetailsList: {
        pinTries: number,
        pinType: number,
        dateSet: "2021-02-03",
        dateChanged: "2021-02-03"
      }[],
      cardProduct: {
        institutionCode: string,
        productCode: string,
        description: string,
        bin: string,
        deniedServices: [number],
        localeDescriptionsList:
          {
            locale: string,
            shortDescription: string,
            description: string
          }[]

      }
    }[]
}

export type GetCardsListInquiryReqType = {
  consumerId: string
}
export type GetCardsListInquiryResType = {
  cardDetailsList:
    {
      cardDetails: {
        responseCardIdentifier: {
          pan: string,
          maskedPan: string,
          vPan: string,
          seqno: number
        },
        expiryDate: "2021-02-04",
        effectiveDate: "2021-02-04",
        cardStatus: string,
        oldPlasticExpiryDate: "2021-02-04",
        oldPlasticCardStatus: string,
        embossingName: string,
        title: string,
        firstName: string,
        lastName: string,
        additional: true,
        batchNumber: number,
        serviceCode: string,
        kinship: "string",
        dateOfBirth: "2021-02-04",
        lastActivity: "2021-02-04T12:10:26.072Z",
        lastStatusChangeDate: "2021-02-04",
        activationDate: "2021-02-04",
        dateLastIssued: "2021-02-04",
        PVV: string,
        userData: string,
        userData1: string,
        userData2: string,
        userData3: string,
        userData4: string,
        userData5: string,
        memo: string,
        cardAuthorizationParameters:
          {
            position: number,
            value: string
          }[],
        l10NTitle: string,
        l10NFirstName: string,
        l10NLastName: string
      }
    }[]

}

export type GetCardFeeReqType = {

  cardProductCode: string,
  feeCode?: string,
  vpan?: string,

}

export type GetCardFeeResType = {

  responseCardIdentifier: {
    pan: string,
    maskedPan: string,
    vPan: string,
    seqno: number
  },
  applicableFeeList:
    {
      feeProfileCode: string,
      feeProfileDescription: string,
      feeOperation: {
        feeCode: number,
        description: string,
        cyclic: true
      },
      description: string,
      cycleDetails: {
        code: string,
        description: string,
        cycleBase: number,
        cycleMultiplier: number,
        cycleStart: number,
        cycleDay: number,
        cycleMonth: number
      },
      feeDateField: string,
      feeAmount: number,
      supplementaryFeeAmount: number,
      additionalConditionList:
        {
          conditionCode: string,
          conditionValue: string
        }[],
      feeOverrideList:
        {
          description: string,
          enabled: boolean,
          priority: number,
          overrideAmount: number,
          overrideSupplementaryAmount: number,
          startDate: string,//date
          endDate: string,//date
          applyToAll: boolean,
          feeOverrideScopeList:
            {
              overrideScopeType: string,
              overrideValue: string
            }[]
        }[]
    }[]


}
export type GetCardEmbossingInfoReqType = {

  customerCode?: string,
  vpan?: string,
  sequenceNumber?: number,
  expiryDate?: string,

}

export type GetCardEmbossingInfoResType = {

  track1: string,
  track2: string,
  track3: string,
  emvTrack1: string,
  emvTrack2: string,
  clearPan: string,
  pinBlock: string,
  cvv: string,
  cvv2: string,
  iCvv: string,
  pvv: string

}
export type CardManageReqType = {
  action: number,
  institutionCode: string,
  vPan: string,
  customerCode: string
}


export type CardManageResType = {

  customerDetails: {
    customerCode: string,
    idNumber: string,
    typeId: 0,
    preferredLanguage: string,
    externalCustomerCode: string,
    title: string,
    firstName: string,
    lastName: string,
    dateOfBirth: string,//date
    userData1: string,
    userData2: string,
    userData3: string,
    userData4: string,
    customerSegment: string
  },
  accountDetailsList:
    {
      institutionCode: string,
      accountNumber: string,
      currency: {
        currCode: string,
        alphaCode: string
      },
      accountTypeCode: string,
      classId: number,
      accountStatus: string,
      vipFlag: string,
      blockedAmount: number,
      unclearCredit: number,
      availableBalance: number,
      availableBalanceToSpend: number,
      creditLimit: number,
      remainingCashLimit: number,
      userData1: string,
      userData2: string,
      userData3: string,
      userData4: string,
      userData5: string
    }[],
  cardDetailsList:
    {
      cardDetails: {
        responseCardIdentifier: {
          maskedPan: string,
          vPan: string,
          seqno: number
        },
        expiryDate: string,//date
        effectiveDate: string,//date
        cardStatus: string,
        oldPlasticExpiryDate: string,//date
        oldPlasticCardStatus: string,
        embossingName: string,
        title: string,
        firstName: string,
        lastName: string,
        additional: boolean,
        batchNumber: number,
        serviceCode: string,
        kinship: string,
        dateOfBirth: string,//date
        lastActivity: string,//date
        lastStatusChangeDate: string,//date
        activationDate: string,//date
        dateLastIssued: string,//date
        PVV: string,
        userData: string,
        userData1: string,
        userData2: string,
        userData3: string,
        userData4: string,
        userData5: string,
        memo: string,
        cardAuthorizationParameters:
          {
            position: number,
            value: string
          }[],
        l10NTitle: string,
        l10NFirstName: string,
        l10NLastName: string
      },
      cardProduct: {
        institutionCode: string,
        productCode: string,
        description: string,
        bin: string,
        deniedServices: number[],
        localeDescriptionsList:
          {
            locale: string,
            shortDescription: string,
            description: string
          }[]
      }
    }[]
}

export type CardCancelReqType = {

  userId: string,
  customerId: string,
  VPAN: string

}

export type CardCancelResType = {}

export type CardClaimManageReqType = {
  operationMode: string,
  cardIdentifier?: {
    pan: string,
    Vpan: string,
    sequenceNumber: number,
    expiryDate: string
  },
  accountIdentifier?: {
    accountNumber: string,
    institutionCode: string,
    currency: {
      currCode: string,
      alphaCode: string
    },
    uniqueId: string
  },
  TlogId?: number,
  claimId?: number,
  newClaimStatus?: number,
  claimAmount?: {
    amount: number,
    currency: {
      currCode: string,
      alphaCode: string
    }
  },
  claimReason?: string,
  userMemo?: {
    userName: string,
    memo: string,
    externalReference: string
  }

}
export type CardClaimManageResType = {
  claimId: string
}

export type CardClaimsInquiryReqType = {
  cardId: string
  customerCode?: string
  claimId?: number
  TlogId?: number
  claimReason: string
  claimStatus: string
}
export type CardClaimsInquiryResType =
  {
    ClaimId: number,
    TlogId: number,
    ClaimStatus: number,
    ResponseCardIdentifier: {
      MaskedPan: string,
      VPan: string,
      Seqno: number
    },
    TransactionDetails: {
      TlogId: number,
      stan: number,
      retreivalReferenceNumber: string,
      responseCardIdentifier: {
        MaskedPan: string,
        VPan: string,
        seqno: number
      },
      cardAcceptorLocation: string,
      mcc: number,
      acquirerCountry: string,
      acquirerCountryDetails: {
        isoCode: string,
        alpha3: string,
        alpha2: string,
        defaultCurrency: {
          currCode: string,
          alphaCode: string
        },
        description:
          {
            language: string,
            description: string
          }[]

      },
      transmissionDate: string,
      transmissionTime: string,
      dateLocal: string,
      timeLocal: string,
      transactionStatus: number,
      transactionAmount: {
        amount: number,
        currency: {
          currCode: string,
          alphaCode: string
        }
      },
      billingAmount: {
        amount: number,
        currency: {
          currCode: string,
          alphaCode: string
        }
      },
      actionCode: string,
      responseCode: string,
      systemDate: string,
      messageClass: string,
      transctionCode: number,
      cardAcceptorId: string,
      cardAcceptorName: string,
      cardAcceptorCity: string,
      approvalCode: string,
      acquirerId: string,
      originalTransmissionDate: string,
      originalTransmissionTime: string,
      originalMessageClass: string,
      rejectionReason: number,
      accountNumber: string,
      commissionAmount: {
        amount: number,
        currency: {
          currCode: string,
          alphaCode: string
        }
      },
      pending: true,
      rejectionDebugText: string
    }
  }[]


export type CardCurrencyExchangeReqType =
  {
    action?: string,
    Vpan?: string,
    customerCode: string,
    fromAccountCurrency: {
      alphaCode: string
    },
    toAccountCurrency: {
      alphaCode: string
    },
    transferAmount: number,
    itemSource?: string,
    itemReferenceCode?: string,
    description?: string
  }

export type CardCurrencyExchangeReqType = {
  "FromCreditAccountDetails": {
    "InstitutionCode": string,
    "AccountNumber": string,
    "Currency": {
      "AlphaCode": string
    },
    "ChargeProfileCode": string,
    "CcsScheme": string,
    "UserData1": string,
    "UserData2": string,
    "AllowedCashPercentage": 0,
    "CreditLimit": 0,
    "Balance": 0,
    "TotalAmountUsed": 0,
    "CurrentCycleBalance": 0,
    "PreviousCycleBalance": 0,
    "OldCyclesBalance": 0,
    "StatementBalance": 0,
    "OTB": 0,
    "EffectiveOTB": 0,
    "Surplus": 0,
    "EffectiveSurplus": 0,
    "Payments": 0,
    "DelinquencyLevel": 0,
    "SettlementPercentage": 0,
    "MinimumPayment": 0,
    "PreviousBalance": 0,
    "PreviousMinimumPayment": 0,
    "PreviousSurplus": 0,
    "ConsecutiveLatePayments": 0,
    "CycleCode": string,
    "CyclePhase": 0,
    "LastCashMovementDate": string,
    "Debits": 0,
    "Credits": 0,
    "DueBalance": 0,
    "NotDueBalance": 0,
    "LastPaymentDate": string,
    "InstallmentBalance": 0,
    "PreviousInstallmentBalance": 0,
    "LastSatisfiedPayByDate": string,
    "ComponentBalanceDetailsList": [
      {
        "ComponentCode": 0,
        "ComponentBalance": {
          "FullBalance": 0,
          "CurrentCycleBalance": 0,
          "PreviousCycleBalance": 0,
          "OldCycleBalance": 0
        },
        "DueComponentBalance": {
          "FullBalance": 0,
          "CurrentCycleBalance": 0,
          "PreviousCycleBalance": 0,
          "OldCycleBalance": 0
        },
        "NotDueComponentBalance": {
          "FullBalance": 0,
          "CurrentCycleBalance": 0,
          "PreviousCycleBalance": 0,
          "OldCycleBalance": 0
        }
      }
    ],
    "CreditCycleDetails": {
      "InstitutionCode": string,
      "CycleCode": string,
      "Description": string,
      "CyclesPerMonth": 0,
      "CycleDay": 0,
      "DateStart": string,
      "DateEnd": string,
      "StatementDayOffset": 0,
      "PayByDateOffset": 0,
      "GraceDaysOffset": 0,
      "CycleCount": 0,
      "OriginalStartDate": string,
      "PayByDate": string,
      "DirectDebitOffset": 0,
      "PayByDateDayOfMonth": 0,
      "PayByDateMethod": 1,
      "PayByDatePaymentOffset": 0,
      "StatementDate": string
    },
    "DueAgeDetails": [
      {
        "Cycle": 0,
        "DateCycleStarted": string,
        "DueDate": string,
        "AmountDue": 0,
        "OverlimitAmount": 0
      }
    ],
    "DirectDebitDetails": {
      "PaymentMethod": 0,
      "DirectDebitAccountNumber": string,
      "Currency": {
        "AlphaCode": string
      },
      "DirectDebitPurgeDate": string
    },
    "LastStatementDate": string
  },
  "ToCreditAccountDetails": {
    "InstitutionCode": string,
    "AccountNumber": string,
    "Currency": {
      "AlphaCode": string
    },
    "ChargeProfileCode": string,
    "CcsScheme": string,
    "UserData1": string,
    "UserData2": string,
    "AllowedCashPercentage": 0,
    "CreditLimit": 0,
    "Balance": 0,
    "TotalAmountUsed": 0,
    "CurrentCycleBalance": 0,
    "PreviousCycleBalance": 0,
    "OldCyclesBalance": 0,
    "StatementBalance": 0,
    "OTB": 0,
    "EffectiveOTB": 0,
    "Surplus": 0,
    "EffectiveSurplus": 0,
    "Payments": 0,
    "DelinquencyLevel": 0,
    "SettlementPercentage": 0,
    "MinimumPayment": 0,
    "PreviousBalance": 0,
    "PreviousMinimumPayment": 0,
    "PreviousSurplus": 0,
    "ConsecutiveLatePayments": 0,
    "CycleCode": string,
    "CyclePhase": 0,
    "LastCashMovementDate": string,
    "Debits": 0,
    "Credits": 0,
    "DueBalance": 0,
    "NotDueBalance": 0,
    "LastPaymentDate": string,
    "InstallmentBalance": 0,
    "PreviousInstallmentBalance": 0,
    "LastSatisfiedPayByDate": string,
    "ComponentBalanceDetailsList": [
      {
        "ComponentCode": 0,
        "ComponentBalance": {
          "FullBalance": 0,
          "CurrentCycleBalance": 0,
          "PreviousCycleBalance": 0,
          "OldCycleBalance": 0
        },
        "DueComponentBalance": {
          "FullBalance": 0,
          "CurrentCycleBalance": 0,
          "PreviousCycleBalance": 0,
          "OldCycleBalance": 0
        },
        "NotDueComponentBalance": {
          "FullBalance": 0,
          "CurrentCycleBalance": 0,
          "PreviousCycleBalance": 0,
          "OldCycleBalance": 0
        }
      }
    ],
    "CreditCycleDetails": {
      "InstitutionCode": string,
      "CycleCode": string,
      "Description": string,
      "CyclesPerMonth": 0,
      "CycleDay": 0,
      "DateStart": string,
      "DateEnd": string,
      "StatementDayOffset": 0,
      "PayByDateOffset": 0,
      "GraceDaysOffset": 0,
      "CycleCount": 0,
      "OriginalStartDate": string,
      "PayByDate": string,
      "DirectDebitOffset": 0,
      "PayByDateDayOfMonth": 0,
      "PayByDateMethod": 1,
      "PayByDatePaymentOffset": 0,
      "StatementDate": string
    },
    "DueAgeDetails": [
      {
        "Cycle": 0,
        "DateCycleStarted": string,
        "DueDate": string,
        "AmountDue": 0,
        "OverlimitAmount": 0
      }
    ],
    "DirectDebitDetails": {
      "PaymentMethod": 0,
      "DirectDebitAccountNumber": string,
      "Currency": {
        "AlphaCode": string
      },
      "DirectDebitPurgeDate": string
    },
    "LastStatementDate": string
  },
  "FromTransactionDetails": {
    "ItemId": 0,
    "TlogId": 0,
    "AccountNumber": string,
    "ResponseCardIdentifier": {
      "Pan": string,
      "MaskedPan": string,
      "VPan": string,
      "Seqno": 0
    },
    "BillingAmount": {
      "Amount": 0,
      "Currency": {
        "AlphaCode": string
      }
    },
    "TransactionAmount": {
      "Amount": 0,
      "Currency": {
        "AlphaCode": string
      }
    },
    "LocalDate": string,
    "TransmissionDate": string,
    "TransmissionTime": string,
    "SystemDate": string,
    "StatementDate": "2021-02-08",
    "TransactionDate": "2021-02-08",
    "Description": "string",
    "TransctionCode": 0,
    "TransactionStatus": 0,
    "MessageClass": "1",
    "FunctionCode": "string",
    "Mcc": 0,
    "CardAcceptorId": "string",
    "AcquirerId": "string",
    "AcquirerCountry": "string",
    "AcquirerCountryDetails": {
      "IsoCode": "string",
      "Alpha3": "string",
      "Alpha2": "string",
      "DefaultCurrency": {
        "AlphaCode": "string"
      },
      "Description": [
        {
          "Language": "string",
          "Description": "string"
        }
      ]
    },
    "Posted": true,
    "Stan": 0,
    "RetreivalReferenceNumber": "string",
    "CardAcceptorLocation": "string",
    "ItemType": 0,
    "TerminalCode": "string",
    "ApplicationRule": 0,
    "UserData": "string",
    "AuthorizationAccountNumber": "string",
    "Description2": "string",
    "Description3": "string",
    "ItemCategory": {
      "CategoryCode": "string",
      "LocaleDescriptionsList": [
        {
          "Locale": "string",
          "ShortDescription": "string",
          "Description": "string"
        }
      ]
    },
    "ItemSrouce": "string",
    "ReferenceCode": "string",
    "ReferenceType": 0,
    "CreditDebit": "C",
    "CreditTransactionMarkup": {
      "MinimumMarkupAmount": {
        "Amount": 0,
        "Currency": {
          "AlphaCode": "string"
        }
      },
      "MarkupPercentage": 0,
      "MarkupAmount": 0,
      "ConversionRate": 0
    }
  },
  "FromCommissionTransactionDetailsList": [
    {
      "ItemId": 0,
      "TlogId": 0,
      "AccountNumber": "string",
      "ResponseCardIdentifier": {
        "Pan": "string",
        "MaskedPan": "string",
        "VPan": "string",
        "Seqno": 0
      },
      "BillingAmount": {
        "Amount": 0,
        "Currency": {
          "AlphaCode": "string"
        }
      },
      "TransactionAmount": {
        "Amount": 0,
        "Currency": {
          "AlphaCode": "string"
        }
      },
      "LocalDate": "2021-02-08",
      "TransmissionDate": "2021-02-08",
      "TransmissionTime": "string",
      "SystemDate": "2021-02-08",
      "StatementDate": "2021-02-08",
      "TransactionDate": "2021-02-08",
      "Description": "string",
      "TransctionCode": 0,
      "TransactionStatus": 0,
      "MessageClass": "1",
      "FunctionCode": "string",
      "Mcc": 0,
      "CardAcceptorId": "string",
      "AcquirerId": "string",
      "AcquirerCountry": "string",
      "AcquirerCountryDetails": {
        "IsoCode": "string",
        "Alpha3": "string",
        "Alpha2": "string",
        "DefaultCurrency": {
          "AlphaCode": "string"
        },
        "Description": [
          {
            "Language": "string",
            "Description": "string"
          }
        ]
      },
      "Posted": true,
      "Stan": 0,
      "RetreivalReferenceNumber": "string",
      "CardAcceptorLocation": "string",
      "ItemType": 0,
      "TerminalCode": "string",
      "ApplicationRule": 0,
      "UserData": "string",
      "AuthorizationAccountNumber": "string",
      "Description2": "string",
      "Description3": "string",
      "ItemCategory": {
        "CategoryCode": "string",
        "LocaleDescriptionsList": [
          {
            "Locale": "string",
            "ShortDescription": "string",
            "Description": "string"
          }
        ]
      },
      "ItemSrouce": "string",
      "ReferenceCode": "string",
      "ReferenceType": 0,
      "CreditDebit": "C",
      "CreditTransactionMarkup": {
        "MinimumMarkupAmount": {
          "Amount": 0,
          "Currency": {
            "AlphaCode": "string"
          }
        },
        "MarkupPercentage": 0,
        "MarkupAmount": 0,
        "ConversionRate": 0
      }
    }
  ],
  "ToTransactionDetails": {
    "ItemId": 0,
    "TlogId": 0,
    "AccountNumber": "string",
    "ResponseCardIdentifier": {
      "Pan": "string",
      "MaskedPan": "string",
      "VPan": "string",
      "Seqno": 0
    },
    "BillingAmount": {
      "Amount": 0,
      "Currency": {
        "AlphaCode": "string"
      }
    },
    "TransactionAmount": {
      "Amount": 0,
      "Currency": {
        "AlphaCode": "string"
      }
    },
    "LocalDate": "2021-02-08",
    "TransmissionDate": "2021-02-08",
    "TransmissionTime": "string",
    "SystemDate": "2021-02-08",
    "StatementDate": "2021-02-08",
    "TransactionDate": "2021-02-08",
    "Description": "string",
    "TransctionCode": 0,
    "TransactionStatus": 0,
    "MessageClass": "1",
    "FunctionCode": "string",
    "Mcc": 0,
    "CardAcceptorId": "string",
    "AcquirerId": "string",
    "AcquirerCountry": "string",
    "AcquirerCountryDetails": {
      "IsoCode": "string",
      "Alpha3": "string",
      "Alpha2": "string",
      "DefaultCurrency": {
        "AlphaCode": "string"
      },
      "Description":
        {
          "Language": "string",
          "Description": "string"
        }[]

    },
    "Posted": true,
    "Stan": 0,
    "RetreivalReferenceNumber": "string",
    "CardAcceptorLocation": "string",
    "ItemType": 0,
    "TerminalCode": "string",
    "ApplicationRule": 0,
    "UserData": "string",
    "AuthorizationAccountNumber": "string",
    "Description2": "string",
    "Description3": "string",
    "ItemCategory": {
      "CategoryCode": "string",
      "LocaleDescriptionsList": [
        {
          "Locale": "string",
          "ShortDescription": "string",
          "Description": "string"
        }
      ]
    },
    "ItemSrouce": "string",
    "ReferenceCode": "string",
    "ReferenceType": 0,
    "CreditDebit": "C",
    "CreditTransactionMarkup": {
      "MinimumMarkupAmount": {
        "Amount": 0,
        "Currency": {
          "AlphaCode": "string"
        }
      },
      "MarkupPercentage": 0,
      "MarkupAmount": 0,
      "ConversionRate": 0
    }
  },
  "ToCommissionTransactionDetailsList":
    {
      "ItemId": 0,
      "TlogId": 0,
      "AccountNumber": "string",
      "ResponseCardIdentifier": {
        "Pan": "string",
        "MaskedPan": "string",
        "VPan": "string",
        "Seqno": 0
      },
      "BillingAmount": {
        "Amount": 0,
        "Currency": {
          "AlphaCode": "string"
        }
      },
      "TransactionAmount": {
        "Amount": 0,
        "Currency": {
          "AlphaCode": "string"
        }
      },
      "LocalDate": "2021-02-08",
      "TransmissionDate": "2021-02-08",
      "TransmissionTime": "string",
      "SystemDate": "2021-02-08",
      "StatementDate": "2021-02-08",
      "TransactionDate": "2021-02-08",
      "Description": "string",
      "TransctionCode": 0,
      "TransactionStatus": 0,
      "MessageClass": "1",
      "FunctionCode": "string",
      "Mcc": 0,
      "CardAcceptorId": "string",
      "AcquirerId": "string",
      "AcquirerCountry": "string",
      "AcquirerCountryDetails": {
        "IsoCode": "string",
        "Alpha3": "string",
        "Alpha2": "string",
        "DefaultCurrency": {
          "AlphaCode": "string"
        },
        "Description": [
          {
            "Language": "string",
            "Description": "string"
          }
        ]
      },
      "Posted": true,
      "Stan": 0,
      "RetreivalReferenceNumber": "string",
      "CardAcceptorLocation": "string",
      "ItemType": 0,
      "TerminalCode": "string",
      "ApplicationRule": 0,
      "UserData": "string",
      "AuthorizationAccountNumber": "string",
      "Description2": "string",
      "Description3": "string",
      "ItemCategory": {
        "CategoryCode": "string",
        "LocaleDescriptionsList": [
          {
            "Locale": "string",
            "ShortDescription": "string",
            "Description": "string"
          }
        ]
      },
      "ItemSrouce": "string",
      "ReferenceCode": "string",
      "ReferenceType": 0,
      "CreditDebit": "C",
      "CreditTransactionMarkup": {
        "MinimumMarkupAmount": {
          "Amount": 0,
          "Currency": {
            "AlphaCode": "string"
          }
        },
        "MarkupPercentage": 0,
        "MarkupAmount": 0,
        "ConversionRate": 0
      }
    }[]

}

