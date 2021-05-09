// @flow
import type {APIResponseType} from '../util/types';
import {object} from 'yup';

export interface CardsInterface {
    getCardsDetails(req: GetCardsDetailsReqType): Promise<{ body: GetCardsDetailsResType } & APIResponseType>,

    getCardsListInquiry(req: GetCardsListInquiryReqType): Promise<{ body: GetCardsListInquiryResType } & APIResponseType>,

    cardManage(req: CardManageReqType): Promise<{ body: CardManageResType } & APIResponseType>,

    getCardFee(req: GetCardFeeReqType): Promise<{ body: GetCardFeeResType } & APIResponseType>,

    cardCancel(req: CardCancelReqType): Promise<{ body: CardCancelResType } & APIResponseType>,

    cardClaimManage(req: CardClaimManageReqType): Promise<{ body: CardClaimManageResType } & APIResponseType>,

    cardClaimsInquiry(req: CardClaimsInquiryReqType): Promise<{ body: CardClaimsInquiryResType } & APIResponseType>,

    cardFailoverManage(req: CardFailoverManageReqType): Promise<{ body: CardFailoverManageResType } & APIResponseType>,

    cardIssuance(req: CardIssuanceReqType): Promise<{ body: CardIssuanceResType } & APIResponseType>,

    cardIssuanceValidate(req: CardIssuanceValidateReqType): Promise<{ body: CardIssuanceValidateResType } & APIResponseType>,

    cardPendingAuthorizationsInquiry(req: CardPendingAuthorizationsInquiryReqType): Promise<{ body: CardPendingAuthorizationsInquiryResType } & APIResponseType>,

    cardPinManage(req: CardPinManageReqType): Promise<{ body: CardPinManageResType } & APIResponseType>,

    getCardsEmbossingInfo(req: GetCardEmbossingInfoReqType): Promise<{ body: GetCardEmbossingInfoResType } & APIResponseType>,

    cardRiskPreferencesInquiry(req: CardRiskPreferencesInquiryReqType): Promise<{ body: CardRiskPreferencesInquiryResType } & APIResponseType>,

    cardRiskPreferencesManage(req: CardRiskPreferencesManageReqType): Promise<{ body: CardRiskPreferencesManageReqType } & APIResponseType>,

    CardAuthParamUpdate(req: CardAuthParamUpdateReqType): Promis<{ body: CardAuthParamUpdateResType } & APIResponseType>,

    creditCardTransactionsInquiry(req: CreditCardTransactionsInquiryReqType): Promise<{ body: CreditCardTransactionsInquiryResType } & APIResponseType>,

    creditCardStatusUpdateInquiry(req: CreditCardStatusUpdateInquiryReqType): Promise<{ body: CreditCardStatusUpdateInquiryResType } & APIResponseType>,

    forexRate(req: ForexRateReqType): Promise<{ body: ForexRateResType } & APIResponseType>,

    validateCardLoad(req: ValidateCardLoadReqType): Promise<{ body: ValidateCardLoadResType } & APIResponseType>,

    executeCardLoad(req: ExecuteCardLoadReqType): Promise<{ body: ExecuteCardLoadResType } & APIResponseType>,

    validateCardUnLoad(req: ValidateCardUnLoadReqType): Promise<{ body: ValidateCardUnLoadResType } & APIResponseType>,

    executeCardUnLoad(req: ExecuteCardUnLoadReqType): Promise<{ body: ExecuteCardUnLoadResType } & APIResponseType>,

    cardExchangeCurrency(req: CardExchangeCurrencyReqType): Promise<{ body: CardExchangeCurrencyResType } & APIResponseType>,

    addCardAccountCurrency(req: AddCardAccountCurrencyReqType): Promise<{ body: AddCardAccountCurrencyResType } & APIResponseType>,

    getCardAllowedCurrency(req: GetCardAllowedCurrencyReqType): Promise<{ body: GetCardAllowedCurrencyResType } & APIResponseType>,

    removeCardAccountCurrency(req: RemoveCardAccountCurrencyReqType): Promise<{ body: RemoveCardAccountCurrencyResType } & APIResponseType>,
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
                renewsOn: string,
                effectiveDate: string,
                cardStatus: string,
                oldPlasticExpiryDate: string,
                oldPlasticCardStatus: string,
                embossingName: string,
                title: string,
                firstName: string,
                lastName: string,
                fullName: string,
                additional: boolean,
                batchNumber: number,
                serviceCode: string,
                kinship: string,
                dateOfBirth: string,
                lastActivity: string,
                lastStatusChangeDate: string,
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
                lastActivity: string,
                lastStatusChangeDate: string,
                activationDate: string,
                dateLastIssued: string,
                PVV: string,
                userData: string,
                userData1: string,
                userData2: string,
                userData3: string,
                userData4: string,
                userData5: string,
                cemo: string,
                cardAuthorizationParameters:
                    {
                        position: number,
                        value: string
                    }[],
                l10NTitle: string,
                l10NFirstName: string,
                l10NLastName: string
            },
            cardProduct:
                { productCode: string },
            accountDetailsList: {
                accountDetails: {
                    availableBalance: string,
                    currency: {
                        currCode: string,
                        alphaCode: string,

                    },
                    priority: string,

                },
            },
        }[],
    accountDetailsList:
        {
            accountDetails: {
                institutionCode: string,
                accountNumber: string,
                currency: {
                    currCode: string,
                    alphaCode: string
                },
                accountTypeCode: string,
                classId: string,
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
                cyclic: boolean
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

    UserId: string,
    CustomerId: string,
    CardType: string,
    VPAN: string

}
export type CardCancelResType = {}

export type CardClaimManageReqType = {
    OperationMode: string,
    CardIdentifier?: {
        Pan?: string,
        Vpan?: string,
        SequenceNumber?: number,
        ExpiryDate?: string
    },
    AccountIdentifier?: {
        AccountNumber?: string,
        InstitutionCode: string,
        Currency?: {
            CurrCode?: string,
            AlphaCode?: string
        },
        UniqueId?: string
    },
    TlogId?: number,
    ClaimId?: number,
    NewClaimStatus?: number,
    ClaimAmount?: {
        Amount: number,
        Currency: {
            CurrCode: string,
            AlphaCode: string
        }
    },
    ClaimReason?: string,
    UserMemo?: {
        UserName: string,
        Memo: string,
        ExternalReference: string
    },
    Channel: string,
    AmountFlag: string,
    ClaimType: string,
    CreditCustomer: boolean

}
export type CardClaimManageResType = {
    ClaimId: string
}

export type CardClaimsInquiryReqType = {
    cardId: string,
    customerCode?: string,
    claimId?: number,
    TlogId?: number,
    claimReason: string,
    claimStatus: string,
}
export type CardClaimsInquiryResType = {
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
        Stan: number,
        RetreivalReferenceNumber: string,
        ResponseCardIdentifier: {
            MaskedPan: string,
            VPan: string,
            Seqno: number
        },
        CardAcceptorLocation: string,
        Mcc: number,
        AcquirerCountry: string,
        AcquirerCountryDetails: {
            IsoCode: string,
            Alpha3: string,
            Alpha2: string,
            DefaultCurrency: {
                CurrCode: string,
                AlphaCode: string
            },
            Description:
                {
                    Language: string,
                    Description: string
                }[]

        },
        TransmissionDate: string,
        TransmissionTime: string,
        DateLocal: string,
        TimeLocal: string,
        TransactionStatus: number,
        TransactionAmount: {
            Amount: number,
            Currency: {
                CurrCode: string,
                AlphaCode: string
            }
        },
        BillingAmount: {
            Amount: number,
            Currency: {
                CurrCode: string,
                AlphaCode: string
            }
        },
        ActionCode: number,
        ResponseCode: string,
        SystemDate: string,
        MessageClass: 1,
        TransctionCode: number,
        CardAcceptorId: string,
        CardAcceptorName: string,
        CardAcceptorCity: string,
        ApprovalCode: string,
        AcquirerId: string,
        OriginalTransmissionDate: string,
        OriginalTransmissionTime: string,
        OriginalMessageClass: number,
        RejectionReason: number,
        AccountNumber: string,
        CommissionAmount: {
            Amount: number,
            Currency: {
                CurrCode: string,
                AlphaCode: string
            }
        },
        Pending: boolean,
        RejectionDebugText: string
    }

}[]

export type CardFailoverManageReqType = {
    Vpan: string,
    CustomerCode?: string,
    AccountPriorityEntryList:
        {
            AccountIdentifier: {
                AccountNumber?: string,
                InstitutionCode: string
            },
            Priority: number
        }[]

}
export type CardFailoverManageResType = {}

export type CardIssuanceReqType = {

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
export type CardIssuanceResType = {
    CardDetails: {
        ResponseCardIdentifier: {
            Pan: string,
            MaskedPan: string,
            VPan: string,
            Seqno: number
        },
        ExpiryDate: string,
        EffectiveDate: string,
        CardStatus: string,
        OldPlasticExpiryDate: string,
        OldPlasticCardStatus: string,
        EmbossingName: string,
        Title: string,
        FirstName: string,
        LastName: string,
        Additional: boolean,
        BatchNumber: number,
        ServiceCode: string,
        Kinship: string,
        DateOfBirth: string,
        LastActivity: string,
        LastStatusChangeDate: string,
        ActivationDate: string,
        DateLastIssued: string,
        PVV: string,
        UserData: string,
        UserData1: string,
        UserData2: string,
        UserData3: string,
        UserData4: string,
        UserData5: string,
        Memo: string,
        CardAuthorizationParameters: [
            {
                Position: number,
                Value: string
            }
        ],
        L1numberNTitle: string,
        L1numberNFirstName: string,
        L1numberNLastName: string
    }
}

export type CardIssuanceValidateReqType = {
    cardProduct: '0001' | '0002',
    cardType: string,
    consumerId: string,
    embossingName: string,
    txnRequestType: 'PLATINUM_CARD_ISSUANCE' | 'CLASSIC_CARD_ISSUANCE',
    walletNumber: string,
}
export type CardIssuanceValidateResType = {
    feeAmt: string,
    feeCurrency: string,
    vatAmt: string,
    vatCurrency: string,
}


export type CardPendingAuthorizationsInquiryReqType = {
    cardId: string,
    customerCode?: string,
    authorizationSearchLevel?: number,
    dateStart?: string,
    dateStart?: string,
    minimumTransactionAmount?: string,
    maximumTransactionAmount?: string,
    transactionCurrency?: string,
    approvalCode?: string,
    pageSize?: string,
    pageNumber?: string
}

export type CardPendingAuthorizationsInquiryResType = {
    PagingDetails: {
        PageSize: number,
        TotalNumberOfResults: number,
        CurrentNumberOfResults: number,
        TotalNumberOfPages: number,
        CurrentPageNumber: number
    },
    PendingAuthorizationList:
        {
            PendingAuthorizationId: number,
            InstitutionCode: string,
            AccountNumber: string,
            ResponseCardIdentifier: {
                Pan: string,
                MaskedPan: string,
                VPan: string,
                Seqno: number
            },
            ApprovalCode: string,
            ApprovalDate: string,
            ApprovalTime: string,
            ApprovalExpiryDate: string,
            BillingAmount: {
                Amount: number,
                Currency: {
                    CurrCode: string,
                    AlphaCode: string
                }
            },
            ActionCode: number,
            ResponseCode: string,
            User: string,
            AcquirerIID: string,
            MerchantCode: string,
            Rrn: string,
            TransactionAmount: {
                Amount: number,
                Currency: {
                    CurrCode: string,
                    AlphaCode: string
                }
            },
            TransactionCode: number,
            Mcc: number,
            ResponseSource: string,
            AuthorizationStatus: string,
            AuthorizationStatusDate: string,
            MessageClass: 1,
            TransactionLogId: number,
            BlockedAmount: {
                Amount: number,
                Currency: {
                    CurrCode: string,
                    AlphaCode: string
                }
            },
            SubTransactionCode: string,
            TransactionReferenceNumber: string,
            OriginalBlockedAmount: {
                Amount: number,
                Currency: {
                    CurrCode: string,
                    AlphaCode: string
                }
            },
            CardAcceptorLocation: string,
            CardAcceptorId: string,
            CardAcceptorName: string,
            CardAcceptorCity: string
        }[]


}


export type CardPinManageReqType = {
    vPan: string,
    expiryDate: string,
    oldPin: string,
    newPin: string,
    customerCode: string
}
export type CardPinManageResType = {}

export type  CardRiskPreferencesInquiryReqType = {
    cardId: string
}
export type  CardRiskPreferencesInquiryResType = {
    RiskPreferences: {
        RestrictionPeriod: {
            DateTimeFrom: string,
            DateTimeTo: string
        },
        CountryRestrictions: {
            AllAllowed: boolean,
            NoneAllowed: boolean,
            AllowedList: [
                string
            ]
        },
        MccRestrictions: {
            AllAllowed: boolean,
            NoneAllowed: boolean,
            AllowedList: [
                string
            ]
        },
        TransactionTypeRestrictions: {
            AllAllowed: boolean,
            NoneAllowed: boolean,
            AllowedList: [
                string
            ]
        }
    }[]
}

export type  CardRiskPreferencesManageReqType = {
    Vpan: string,
    CustomerCode?: string,
    RiskPreferences: {
        RestrictionPeriod?: {
            DateTimeFrom: string,
            DateTimeTo: string
        },
        CountryRestrictions?: {
            AllAllowed: boolean,
            NoneAllowed: boolean,
            AllowedList: [
                string
            ]
        },
        MccRestrictions?: {
            AllAllowed: boolean,
            NoneAllowed: boolean,
            AllowedList: [
                string
            ]
        },
        TransactionTypeRestrictions?: {
            AllAllowed: boolean,
            NoneAllowed: boolean,
            AllowedList: [
                string
            ]
        }
    },
    Action: 'AU' | 'D',
}

export type CardRiskPreferencesManageResType = {}

export type CardAuthParamUpdateReqType = {
    Vpan: string,
    SequenceNumber?: number,
    ExpiryDate?: string,
    AuthParamPosition: 1 | 3,
    AuthParamValue: '0' | '1',
    Description?: string
}

export type CardAuthParamUpdateResType = {}

export type CreditCardTransactionsInquiryReqType = {
    cardId: string,
    pageSize: number,
    pageNumber: number,
    transactionDateFrom?: string,
    transactionDateTo?: string,
    transactionAmountFrom?: number,
    transactionAmountTo?: number,
    ISOAlphaCodeList?: string,
    transactionStatusList?: string,
    rrn?: string,
    itemId?: number,
    postedFlag?: boolean,
    creditDebitFlag?: string,
    mccList?: string
}

export type CreditCardTransactionsInquiryResType = {
    PageDetails: {
        PageSize: number,
        TotalNumberOfResults: number,
        CurrentNumberOfResults: number,
        TotalNumberOfPages: number,
        CurrentPageNumber: number
    },
    CreditCardTransactionList:
        {
            CreditTransactionDetails: {
                ItemId: number,
                TlogId: number,
                AccountNumber: string,
                ResponseCardIdentifier: {
                    MaskedPan: string,
                    VPan: string,
                    Seqno: number
                },
                BillingAmount: {
                    Amount: number,
                    Currency: {
                        CurrCode: string,
                        AlphaCode: string
                    }
                },
                TransactionAmount: {
                    Amount: number,
                    Currency: {
                        CurrCode: string,
                        AlphaCode: string
                    }
                },
                LocalDate: string,
                TransmissionDate: string,
                TransmissionTime: string,
                SystemDate: string,
                StatementDate: string,
                TransactionDate: string,
                Description: string,
                TransctionCode: number,
                TransactionStatus: number,
                MessageClass: string,
                FunctionCode: string,
                Mcc: number,
                CardAcceptorId: string,
                AcquirerId: string,
                AcquirerCountry: string,
                AcquirerCountryDetails?: {
                    IsoCode: string,
                    Alpha3: string,
                    Alpha2: string,
                    DefaultCurrency: {
                        CurrCode: string,
                        AlphaCode: string
                    },
                    Description:
                        {
                            Language: string,
                            Description: string
                        }[]
                },
                Posted: boolean,
                Stan: number,
                RetreivalReferenceNumber: string,
                CardAcceptorLocation: string,
                ItemType: number,
                TerminalCode: string,
                ApplicationRule: number,
                UserData: string,
                AuthorizationAccountNumber: string,
                Description2: string,
                Description3: string,
                ItemCategory: {
                    CategoryCode: string,
                    LocaleDescriptionsList:
                        {
                            Locale: string,
                            ShortDescription: string,
                            Description: string
                        }[]
                },
                ItemSrouce: string,
                ReferenceCode: string,
                ReferenceType: number,
                CreditDebit: string,
                CreditTransactionMarkup: {
                    MinimumMarkupAmount: {
                        Amount: number,
                        Currency: {
                            CurrCode: string,
                            AlphaCode: string
                        }
                    },
                    MarkupPercentage: number,
                    MarkupAmount: number,
                    ConversionRate: number
                }
            },
            AdditionalTransactionDetails?: {
                ApprovalCode: string,
                CardAcceptorName: string,
                CardAcceptorCity: string
            }
        }[]
}
export type CreditCardStatusUpdateInquiryReqType = {
    CardIdentifier: {
        Vpan: string,
        SequenceNumber: number,
        ExpiryDate: string
    },
    NewStatus: string,
    ForceUpdate?: boolean,
    User?: string,
    Description?: string,
    RequestSource?: number,
    UpdateAllCards?: boolean
}
export type CreditCardStatusUpdateInquiryResType = {}


export type ForexRateReqType = {
    code: string,
    sourceAmount: string,
    sourceCurrency: string,
    destinationCurrency: string,
}

export type ForexRateResType = {
    sourceAmount: string,
    sourceCurrency: string,
    sourceCurrencyCode: string,
    destinationAmount: string,
    destinationCurrency: string,
    destinationCurrencyCode: string,
}

export type ValidateCardLoadReqType = {
    // userId: string,
    // targetVpan: string,
    // sourceWalletNum: string,
    // targetAmt: string,
    // targetCurrencyCode: string,
    // targetCurrencyAlpha: string,

    targetCardVPAN: string,
    sourceWalletNumber: string,
    targetAmount: {
        currency: string,
        value: number
    },
    transactionRequestType: string,
    accountNumber: string,

}
export type ValidateCardLoadResType = {

    feeAmount: {
        currency: string,
        value: number
    },
    vatAmount: {
        currency: string,
        value: number
    },
    exchangeRate: number,
    sourceAmount: {
        currency: string,
        value: number
    },
    AccountNumber:number
}

export type ExecuteCardLoadReqType = {


    targetCardVPAN: string,
    sourceWalletNumber: string,
    targetAmount: {
        currency: string,
        value: number,
    },
    transactionRequestType: string,
    accountNumber: string,


}
export type ExecuteCardLoadResType = {}


export type ValidateCardUnLoadReqType = {

    sourceCardVPAN: string,
    targetWallet: string,
    sourceAmount: {
        currency: string,
        value: number
    },
    transactionRequestType: string,
    AccountNumber: string,
    // vpan: string,
    // customerCode: string,
    // transactionAmount: number,
    // transactionCurrency: string,
    // refCode: string,
    // description: string,
    // txnDate: string,
    // walletNum: string,
}
export type ValidateCardUnLoadResType = {

    targetAmount: {
        currency: string,
        value: number
    },
    exchangeRate: number,
    feeAmount: {
        currency: string,
        value: number
    },
    vatAmount: {
        currency: string,
        value: number
    }

}

export type ExecuteCardUnLoadReqType = {
    sourceCardVPAN: string,
    targetWallet: string,
    sourceAmount: {
        currency: string,
        value: number
    },
    targetAmount: {
        currency: string,
        value: number,
    },
    transactionRequestType: string,
    accountNumber: string,
    // userId: string,
    // sourceVpan: string,
    // targetWallet: string,
    // sourceAmt: number,
    // sourceCurrency: string,
    // sourceCurrencyCode: string,
    // targetAmount: number,
    // targetCurrency: string,
    // targetCurrencyCode: string,
    // txnRequestType: string,
}
export type ExecuteCardUnLoadResType = {}

export type CardExchangeCurrencyReqType = {
    type: 'validate' | 'execute',
    vpan: string,
    consumerId: string,
    fromCurrency: string,
    toCurrency: string,
    amount: string,
    description: string,
    ItemSource: string,
    ItemReferenceCode: string,
}
export type CardExchangeCurrencyResType = {}


export type AddCardAccountCurrencyReqType = {
    vpan: string,
    addedCurrency: string,
    walletNumber: string,
    walletCurrency: string,
};
export type AddCardAccountCurrencyResType = {};

export type GetCardAllowedCurrencyReqType = {
    vpan: string,
};
export type GetCardAllowedCurrencyResType = {
    currenciesList: { code: string, feeAmount: number, feeCurrency: number } []
};

export type RemoveCardAccountCurrencyReqType = {
    vpan: string,
    accountNumber: string,
};
export type RemoveCardAccountCurrencyResType = {};

