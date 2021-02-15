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
                expiryDate: string,
                effectiveDate: string,
        cardStatus: string,
                oldPlasticExpiryDate: string,
        oldPlasticCardStatus: string,
        embossingName: string,
        title: string,
        firstName: string,
        lastName: string,
        additional: boolean,
        batchNumber: number,
        serviceCode: string,
        kinship: string,
                dateOfBirth: string,
                lastActivity:string,
                lastStatusChangeDate:string,
                activationDate: string,
                dateLastIssued: string,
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
                dateSet: string,
                dateChanged: string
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


{

export type CardFailoverManageReqType =
  {
    Vpan: string,
    customerCode: string,
    accountPriorityEntryList:
    {
      accountIdentifier: {
        accountNumber: string,
        institutionCode: string
      },
      priority: number
    }[]

  }
}
export type CardFailoverManageResType = {

}

export type CardIssuanceReqType={

  userId: string,
  walletNumber: string,
  cardProduct: string,
  cardType: string,
  embossingName: string,
  applicationAddress: {
    addressLine1: string,
    addressLine2: string,
    addressLine3: string,
    addressLine4: string,
    addressLine5: string,
    directions: string,
    city: string,
    postalCode: string,
    province: string,
    territory: string,
    state: string,
    region: string,
    county: string,
    country: string,
    PoBox: string,
    addressRole: number

  }
}
export type CardIssuanceReqType= {
    CardDetails: {
      responseCardIdentifier: {
        pan: string,
          maskedPan: string,
          VPan: string,
          Seqno: number
      },
      expiryDate: string,
        effectiveDate: string,
        cardStatus: string,
        oldPlasticExpiryDate: string,
        oldPlasticCardStatus: string,
        embossingName:string,
        title: string,
        firstName:string,
        lastName: string,
        additional: boolean,
        batchNumber:number,
        serviceCode: string,
        kinship: string,
        dateOfBirth:string,
        lastActivity: string,
        lastStatusChangeDate:string,
        activationDate: string,
        dateLastIssued: string,
        PVV: string,
        userData: string,
        userData1: string,
        userData2: string,
        userData3: string,
        userData4:string,
        userData5: string,
        memo: string,
        cardAuthorizationParameters:
        {
          position: number,
          value: string
        }[],
        l10NTitle: string,
        l10NFirstName :string,
        l10NLastName: string
    }
  }

export type CardPendingAuthorizationsInquiryReqType={
  cardId:string,
  customerCode?: string,
  authorizationSearchLevel?:number,
  dateStart?:string,
  dateStart?:string,
  minimumTransactionAmount?:string,
  maximumTransactionAmount?:string,
  transactionCurrency?:string,
  approvalCode?:string,
  pageSize?:string,
  pageNumber?:string
}
export type CardPendingAuthorizationsInquiryResType={
  pagingDetails: {
    pageSize: number,
    totalNumberOfResults: number,
    currentNumberOfResults: number,
   totalNumberOfPages: number,
  currentPageNumber: number
    
  },
pendingAuthorizationList:
    {
      pendingAuthorizationId: number,
      institutionCode: string,
      accountNumber: string,
      responseCardIdentifier: {
       pan: string,
     maskedPan: string,
        VPan: string,
      seqno: number
      },
      approvalCode: string,
      approvalDate: string,
      approvalTime: string,
      approvalExpiryDate: string,
     billingAmount: {
      amount: number,
      currency: {
         currCode: string,
         alphaCode: string
        }
      },
   actionCode: number,
    responseCode: string,
    user: string,
      acquirerIID: string,
      merchantCode: string,
    rrn: string,
     transactionAmount: {
       amount: string,
        currency: {
        currCode: string,
       alphaCode: string
        }
      },
      transactionCode: number,
     mcc: number,
     responseSource: string,
      authorizationStatus: string,
      authorizationStatusDate: string,
      messageClass: string,
     transactionLogId: number,
     blockedAmount: {
       amount: number,
       currency: {
         currCode: string,
        alphaCode: string
        }
      },
     subTransactionCode: string,
    transactionReferenceNumber: string,
    originalBlockedAmount: {
       amount: string,
       currency: {
         currCode: string,
        alphaCode: string
        }
      },
      cardAcceptorLocation: string,
      cardAcceptorId: string,
     cardAcceptorName: string,
      cardAcceptorCity: string
    }[]
}



export type CardPinManageReqType={
  Vpan: string,
  expiryDate: string,
 oldPin: string,
 newPin: string,
customerCode: string
}
export type CardPinManageResType={}
export type  CardRiskPreferencesInquiry={}
