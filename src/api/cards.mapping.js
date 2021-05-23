// @flow
import type {APIResponseStructureType, APIResponseType, WalletTypes} from '../util/types';
import type {
    GetCardsDetailsResType,
    GetCardsDetailsReqType,
    GetCardsListInquiryReqType,
    GetCardsListInquiryResType,
    GetCardFeeResType,
    GetCardFeeReqType,
    GetCardEmbossingInfoResType,
    GetCardEmbossingInfoReqType,
    CardManageResType,
    CardManageReqType,
    CardCancelReqType,
    CardCancelResType,
    CardClaimManageReqType,
    CardClaimManageResType,
    CardClaimsInquiryResType,
    CardClaimsInquiryReqType,
    CardPendingAuthorizationsInquiryReqType,
    CardPendingAuthorizationsInquiryResType,
    CardPinManageReqType,
    CardPinManageResType,
    CardRiskPreferencesInquiryReqType,
    CardRiskPreferencesInquiryResType,
    CardFailoverManageReqType,
    CardFailoverManageResType,
    CardIssuanceResType,
    CardIssuanceReqType,
    CreditCardTransactionsInquiryReqType,
    CreditCardTransactionsInquiryResType,
    CardRiskPreferencesManageReqType,
    CardRiskPreferencesManageResType,
    ForexRateReqType,
    ValidateCardLoadReqType,
    ExecuteCardLoadReqType,
    ValidateCardUnLoadReqType,
    ExecuteCardUnLoadReqType,
    CardExchangeCurrencyReqType,
    CardIssuanceValidateReqType,
    CardAuthParamUpdateReqType,
    AddCardAccountCurrencyReqType,
    GetCardAllowedCurrencyReqType,
    RemoveCardAccountCurrencyReqType,
} from './cards.types';
import moment from 'moment';
import {object} from 'yup';
import {Util} from '../util';

let _ = require('lodash');

class CardsMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }

    getCardsDetailsReq(req: GetCardsDetailsReqType): any {
        return ({
            CustomerCode: req.customerCode,
        });
    }

    getCardsDetailsRes(res: any): { body: GetCardsDetailsResType } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {

                    accountDetailsList: body.AccountDetailsList?.map(x => (
                        {
                            accountDetails:
                                {
                                    institutionCode: x.AccountDetails.InstitutionCode
                                    , accountNumber: x.AccountDetails.AccountNumber,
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
                    cardDetailsList: body.CardDetailsList?.map(elm => ({
                        cardDetails: {
                            responseCardIdentifier: {
                                pan: elm.CardDetails.ResponseCardIdentifier?.Pan,
                                maskedPan: elm.CardDetails.ResponseCardIdentifier?.MaskedPan.replace('_', '***').substring(6),
                                vPan: elm.CardDetails.ResponseCardIdentifier?.VPan,
                                seqno: elm.CardDetails.ResponseCardIdentifier?.Seqno,
                            },
                            expiryDate: elm.CardDetails.ExpiryDate,
                            renewsOn: elm.CardDetails.ExpiryDate,
                            effectiveDate: elm.CardDetails.EffectiveDate,
                            cardStatus: elm.CardDetails.CardStatus,
                            oldPlasticExpiryDate: elm.CardDetails.OldPlasticExpiryDate,
                            oldPlasticCardStatus: elm.CardDetails.OldPlasticCardStatus,
                            embossingName: elm.CardDetails.EmbossingName,
                            title: elm.CardDetails.Title,
                            firstName: elm.CardDetails.FirstName,
                            lastName: elm.CardDetails.LastName,
                            fullName: elm.CardDetails.FirstName + ' ' + elm.CardDetails.LastName,
                            additional: elm.CardDetails.Additional,
                            batchNumber: elm.CardDetails.BatchNumber,
                            serviceCode: elm.CardDetails.ServiceCode,
                            kinship: elm.CardDetails.Kinship,
                            dateOfBirth: elm.CardDetails.DateOfBirth,
                            lastActivity: elm.CardDetails.LastActivity,
                            lastStatusChangeDate: elm.CardDetails.LastStatusChangeDate,
                            activationDate: elm.CardDetails.ActivationDate,
                            dateLastIssued: elm.CardDetails.DateLastIssued,
                            PVV: elm.CardDetails.PVV,
                            userData: elm.CardDetails.UserData,
                            userData1: elm.CardDetails.UserData1,
                            userData2: elm.CardDetails.UserData2,
                            userData3: elm.CardDetails.UserData3,
                            userData4: elm.CardDetails.UserData4,
                            userData5: elm.CardDetails.UserData5,
                            memo: elm.CardDetails.Memo,
                            cardAuthorizationParameters: elm.CardDetails.CardAuthorizationParameters?.map(element => (
                                {
                                    position: element.Position,
                                    value: element.Value,
                                }))
                            ,
                            l10NTitle: elm.CardDetails.L10NTitle,
                            l10NFirstName: elm.CardDetails.L10NFirstName,
                            l10NLastName: elm.CardDetails.L10NLastName,
                        },
                        cardPinDetailsList: elm.CardPinDetailsList?.map(xyz => ({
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
                            localeDescriptionsList: elm.CardProduct.LocaleDescriptionsList?.map(asd => (
                                {
                                    locale: asd.Locale,
                                    shortDescription: asd.ShortDescription,
                                    description: asd.Description,
                                })),


                        },
                        LinkedAccountsList:elm.LinkedAccountsList?.map( xyz =>(
                            {
                                Priority:xyz.Priority
                            }
                        ))

                    })),
                },
            }
        );
    }

    getCardsListInquiryReq(req: GetCardsListInquiryReqType): any {
        return ({
            ConsumerId: req.consumerId,
        });
    }

    getCardsListInquiryRes(res: any): { body: GetCardsListInquiryResType } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const httpHeader = res.http_header;
        let curr;
        let arrayOfAccounts;
        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    cardsListToken: httpHeader.cardsToken,
                    cardDetailsList: body.CardDetailsList.map(x => ({
                        cardDetails: {
                            responseCardIdentifier: {
                                pan: x.CardDetails.ResponseCardIdentifier.Pan,
                                maskedPan: x.CardDetails.ResponseCardIdentifier.MaskedPan.replace('_', '***').substring(6),
                                vPan: x.CardDetails.ResponseCardIdentifier.VPan,
                                seqno: x.CardDetails.ResponseCardIdentifier.Seqno,
                            },
                            expiryDate: x.CardDetails.ExpiryDate,
                            effectiveDate: x.CardDetails.EffectiveDate,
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
                            PVV: x.CardDetails.PVV,
                            userData: x.CardDetails.UserData,
                            userData1: x.CardDetails.UserData1,
                            userData2: x.CardDetails.UserData2,
                            userData3: x.CardDetails.UserData3,
                            userData4: x.CardDetails.UserData4,
                            userData5: x.CardDetails.UserData5,
                            memo: x.CardDetails.Memo,
                            cardAuthorizationParameters: x.CardDetails.CardAuthorizationParameters?.map(elm => (
                                {
                                    position: elm.Position,
                                    value: elm.Value,
                                }))
                            ,
                            l10NTitle: x.CardDetails.L10NTitle,
                            l10NFirstName: x.CardDetails.L10NFirstName,
                            l10NLastName: x.CardDetails.L10NLastName,
                        },
                        cardProduct: {
                            productCode: x.CardProduct.ProductCode,
                        },

                        accountDetailsList: (x.LinkedAccountsList.map((elm) => {
                                return _.find(body.AccountDetailsList, (acc) => {
                                    return (acc.AccountDetails.AccountNumber === elm.AccountIdentifier.AccountNumber);
                                });

                            },
                        )).map((details) => ({
                            accountDetails: {
                                availableBalance: details?.AccountDetails.AvailableBalance,
                                currency: {
                                    currCode: details?.AccountDetails.Currency.CurrCode,
                                    alphaCode: details?.AccountDetails.Currency.AlphaCode,
                                },
                                priority: x.LinkedAccountsList[0].Priority,

                            },
                        })),

                        // .map((details) => (
                        //   { accountDetails:details.map(elm=>(
                        //       {
                        //         availableBalance: elm.AvailableBalance,
                        //         currency: {
                        //           currCode: elm.Currency.CurrCode,
                        //           alphaCode:  elm.Currency.AlphaCode,
                        //
                        //         },
                        //       }
                        //     )) }
                        //
                        // )),

                        // _.find(body.AccountDetailsList,(accNumber)=>{
                        //  x.LinkedAccountsList.map((linked)=>{
                        //
                        //    if(accNumber.AccountDetails.AccountNumber === linked.AccountIdentifier.AccountNumber)
                        //      arrayOfAccounts.push(accNumber)
                        //
                        //  })
                        //   if(accNumber.AccountDetails.AccountNumber === x.LinkedAccountsList[0].AccountIdentifier.AccountNumber)
                        //     curr=accNumber.AccountDetails.Currency
                        //   return accNumber.AccountDetails.AccountNumber === x.LinkedAccountsList[0].AccountIdentifier.AccountNumber
                        //
                        // }).AccountDetails.AvailableBalance,


                    })),
                    accountDetailsList: body.AccountDetailsList.map(x => ({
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
            }
        );
    }


    getCardFeeReq(req: GetCardFeeReqType): any {
        return ({
            CardProductCode: req.cardProductCode,
            FeeCode: req.feeCode,
            Vpan: req.vpan,
        });
    }


    getCardFeeRes(res: any): { body: GetCardFeeResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {

                    responseCardIdentifier: {
                        pan: body.ResponseCardIdentifier?.Pan,
                        maskedPan: body.ResponseCardIdentifier?.MaskedPan,
                        vPan: body.ResponseCardIdentifier?.VPan,
                        seqno: body.ResponseCardIdentifier?.Seqno,
                    },
                    applicableFeeList: body.ApplicableFeeList?.map(elm => ({
                        feeProfileCode: elm.FeeProfileCode,
                        feeProfileDescription: elm.FeeProfileDescription,
                        feeOperation: {
                            feeCode: elm.FeeOperation.FeeCode,
                            description: elm.FeeOperation.Description,
                            cyclic: elm.FeeOperation.Cyclic,
                        },
                        description: elm.Description,
                        cycleDetails: {
                            code: elm.CycleDetails.Code,
                            description: elm.CycleDetails.Description,
                            cycleBase: elm.CycleDetails.CycleBase,
                            cycleMultiplier: elm.CycleDetails.CycleMultiplier,
                            cycleStart: elm.CycleDetails.CycleStart,
                            cycleDay: elm.CycleDetails.CycleDay,
                            cycleMonth: elm.CycleDetails.CycleMonth,
                        },
                        feeDateField: elm.FeeDateField,
                        feeAmount: elm.FeeAmount,
                        supplementaryFeeAmount: elm.SupplementaryFeeAmount,
                        additionalConditionList: elm.AdditionalConditionList.map(x => ({
                            conditionCode: x.ConditionCode,
                            conditionValue: x.ConditionValue,
                        })),
                        feeOverrideList: elm.FeeOverrideList.map(y => ({
                            description: y.Description,
                            enabled: y.Enabled,
                            priority: y.Priority,
                            overrideAmount: y.OverrideAmount,
                            overrideSupplementaryAmount: y.OverrideSupplementaryAmount,
                            startDate: y.StartDate,
                            endDate: y.EndDate,
                            applyToAll: y.ApplyToAll,
                            feeOverrideScopeList: y.FeeOverrideScopeList.map(l => (
                                {
                                    overrideScopeType: l.OverrideScopeType,
                                    overrideValue: l.OverrideValue,
                                })),

                        })),

                    })),


                },
            }
        );
    }

    getCardsEmbossingInfosReq(req: GetCardEmbossingInfoReqType): any {
        return ({
            CustomerCode: req.customerCode,
            Vpan: req.vpan,
            SequenceNumber: req.sequenceNumber,
            ExpiryDate: req.expiryDate,
        });
    }

    getCardsEmbossingInfosRes(res: any): { body: GetCardEmbossingInfoResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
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
            }
        );
    }


    cardManageRes(res: any): { body: CardManageResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    customerDetails: {
                        customerCode: body.CustomerDetails.CustomerCode,
                        idNumber: body.CustomerDetails.IdNumber,
                        typeId: body.CustomerDetails.TypeId,
                        preferredLanguage: body.CustomerDetails.P,
                        externalCustomerCode: body.CustomerDetails.ExternalCustomerCode,
                        title: body.CustomerDetails.Title,
                        firstName: body.CustomerDetails.FirstName,
                        lastName: body.CustomerDetails.LastName,
                        dateOfBirth: body.CustomerDetails.DateOfBirth,//date
                        userData1: body.CustomerDetails.UserData1,
                        userData2: body.CustomerDetails.UserData2,
                        userData3: body.CustomerDetails.UserData3,
                        userData4: body.CustomerDetails.UserData4,
                        customerSegment: body.CustomerDetails.CustomerSegment,
                    },
                    accountDetailsList: body.AccountDetailsList.map(elm => ({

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
                    cardDetailsList: body.CardDetailsList.map(x => ({

                        cardDetails: x.CardDetails.map(elm => ({
                            responseCardIdentifier: {
                                maskedPan: elm.ResponseCardIdentifier.MaskedPan,
                                vPan: elm.ResponseCardIdentifier.VPan,
                                seqno: elm.ResponseCardIdentifier.Seqno,
                            },
                            expiryDate: elm.ExpiryDate,//date
                            effectiveDate: elm.EffectiveDate,//date
                            cardStatus: elm.CardStatus,
                            oldPlasticExpiryDate: elm.OldPlasticExpiryDate,//date
                            oldPlasticCardStatus: elm.OldPlasticCardStatus,
                            embossingName: elm.EmbossingName,
                            title: elm.Title,
                            firstName: elm.FirstName,
                            lastName: elm.LastName,
                            additional: elm.Additional,
                            batchNumber: elm.BatchNumber,
                            serviceCode: elm.ServiceCode,
                            kinship: elm.Kinship,
                            dateOfBirth: elm.DateOfBirth,//date
                            lastActivity: elm.LastActivity,//date
                            lastStatusChangeDate: elm.LastStatusChangeDate,//date
                            activationDate: elm.ActivationDate,//date
                            dateLastIssued: elm.DateLastIssued,//date
                            PVV: elm.PVV,
                            userData: elm.UserData,
                            userData1: elm.UserData1,
                            userData2: elm.UserData2,
                            userData3: elm.UserData3,
                            userData4: elm.UserData4,
                            userData5: elm.UserData5,
                            memo: elm.Memo,
                            cardAuthorizationParameters: elm.CardAuthorizationParameters?.map(x => (
                                {
                                    position: x.Position,
                                    value: x.Value,
                                }))
                            ,
                            l10NTitle: elm.L10NTitle,
                            l10NFirstName: elm.L10NFirstName,
                            l10NLastName: elm.L10NLastName,
                        })),
                        cardProduct: {
                            institutionCode: elm.CardProduct.InstitutionCode,
                            productCode: elm.CardProduct.ProductCode,
                            description: elm.CardProduct.Description,
                            bin: elm.CardProduct.Bin,
                            deniedServices: elm.CardProduct.DeniedServices.map(el => ({el})),
                            localeDescriptionsList: elm.CardProduct.LocaleDescriptionsList.map(y => ({
                                locale: y.Locale,
                                shortDescription: y.ShortDescription,
                                description: y.Description,
                            })),

                        },
                    })),


                },
            }
        );


    }

    cardManageReq(req: any): { body: CardManageReqType } & APIResponseType {

        return (
            {
                Action: req.body.Action,
                InstitutionCode: req.body.InstitutionCode,
                VPan: req.body.VPan,
                CustomerCode: req.body.CustomerCode,
            }
        );

    }

    cardCancelReq(req: CardCancelReqType): any {
        return ({
            UserId: req.UserId,
            CustomerId: req.CustomerId,
            CardType: req.CardType,
            VPAN: req.VPAN,
        });

    }

    cardCancelRes(res: any): { body: CardCancelResType } & APIResponseType {

        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {},
            }
        );

    }

    cardClaimManageReq(req: CardClaimManageReqType): any {
        return ({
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
        });

    }

    cardClaimManageRes(res: any): { body: CardClaimManageResType } & APIResponseType {

        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: {
                    ClaimId: body.ClaimId,
                },
            }
        );

    }

    cardClaimsInquiryReq(req: CardClaimsInquiryReqType): any {
        return ({
            cardId: req.cardId,
            customerCode: req.customerCode,
            claimId: req.claimId,
            TlogId: req.TlogId,
            claimReason: req.claimReason,
            claimStatus: req.claimStatus,


        });
    }

    cardClaimsInquiryRes(res: any): { body: CardClaimsInquiryResType } & APIResponseType {

        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: body.map(outerElement => ({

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
                        retreivalReferenceNumber: outerElement.TransactionDetails.RetreivalReferenceNumber,
                        responseCardIdentifier: {
                            MaskedPan: outerElement.TransactionDetails,
                            VPan: outerElement.TransactionDetails.ResponseCardIdentifier.VPan,
                            seqno: outerElement.TransactionDetails.ResponseCardIdentifier.Seqno,
                        },
                        cardAcceptorLocation: outerElement.TransactionDetails.CardAcceptorLocation,
                        mcc: outerElement.TransactionDetails.Mcc,
                        acquirerCountry: outerElement.TransactionDetails.AcquirerCountry,
                        acquirerCountryDetails: {
                            isoCode: outerElement.TransactionDetails.AcquirerCountryDetails.IsoCode,
                            alpha3: outerElement.TransactionDetails.AcquirerCountryDetails.Alpha3,
                            alpha2: outerElement.TransactionDetails.AcquirerCountryDetails.Alpha2,
                            defaultCurrency: {
                                currCode: outerElement.TransactionDetails.AcquirerCountryDetails.DefaultCurrency.CurrCode,
                                alphaCode: outerElement.TransactionDetails.AcquirerCountryDetails.DefaultCurrency.AlphaCode,
                            },
                            description: outerElement.TransactionDetails.AcquirerCountryDetails.Description?.map(element => ({

                                language: element.Language,
                                description: element.Description,


                            })),

                        },
                        transmissionDate: outerElement.TransactionDetails.TransmissionDate,
                        transmissionTime: outerElement.TransactionDetails.TransmissionTime,
                        dateLocal: outerElement.TransactionDetails.DateLocal,
                        timeLocal: outerElement.TransactionDetails.TimeLocal,
                        transactionStatus: outerElement.TransactionDetails.TransactionStatus,
                        transactionAmount: {
                            amount: outerElement.TransactionDetails.TransactionAmount.Amount,
                            currency: {
                                currCode: outerElement.TransactionDetails.TransactionAmount.Currency.CurrCode,
                                alphaCode: outerElement.TransactionDetails.TransactionAmount.Currency.AlphaCode,
                            },
                        },
                        billingAmount: {
                            amount: outerElement.TransactionDetails.BillingAmount.Amount,
                            currency: {
                                currCode: outerElement.TransactionDetails.BillingAmount.Currency.CurrCode,
                                alphaCode: outerElement.TransactionDetails.BillingAmount.Currency.AlphaCode,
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
                        originalTransmissionDate: outerElement.TransactionDetails.OriginalTransmissionDate,
                        originalTransmissionTime: outerElement.TransactionDetails.OriginalTransmissionTime,
                        originalMessageClass: outerElement.TransactionDetails.OriginalMessageClass,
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
                        rejectionDebugText: outerElement.TransactionDetails.RejectionDebugText,
                    },
                })),


            }

        );

    }

    cardPendingAuthorizationsInquiryReq(req: CardPendingAuthorizationsInquiryReqType): any {
        return ({
            cardId: req.cardId,
            customerCode: req.customerCode,
            authorizationSearchLevel: req.authorizationSearchLevel,
            dateStart: req.dateStart,
            minimumTransactionAmount: req.minimumTransactionAmount,
            maximumTransactionAmount: req.maximumTransactionAmount,
            transactionCurrency: req.transactionCurrency,
            approvalCode: req.approvalCode,
            pageSize: req.approvalCode,
            pageNumber: req.approvalCode,

        });
    }

    cardPendingAuthorizationsInquiryRes(res: any): { body: CardPendingAuthorizationsInquiryResType } & APIResponseType {

        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }

        return (
            {
                withError: false,
                body: body.map(element => ({
                    pagingDetails: {
                        pageSize: element.PagingDetails.PageSize,
                        totalNumberOfResults: element.PagingDetails.TotalNumberOfResults,
                        currentNumberOfResults: element.PagingDetails.CurrentNumberOfResults,
                        totalNumberOfPages: element.PagingDetails.TotalNumberOfPages,
                        currentPageNumber: element.PagingDetails.CurrentPageNumber,

                    },
                    pendingAuthorizationList:
                        {
                            pendingAuthorizationId: element.PendingAuthorizationList.pendingAuthorizationId,
                            institutionCode: element.PendingAuthorizationList.InstitutionCode,
                            accountNumber: element.PendingAuthorizationList.AccountNumber,
                            responseCardIdentifier: {
                                pan: element.PendingAuthorizationList.ResponseCardIdentifier.Pan,
                                maskedPan: element.PendingAuthorizationList.ResponseCardIdentifier.MaskedPan,
                                VPan: element.PendingAuthorizationList.ResponseCardIdentifier.VPan,
                                seqno: element.PendingAuthorizationList.ResponseCardIdentifier.Seqno,
                            },
                            approvalCode: element.ApprovalCode,
                            approvalDate: element.ApprovalDate,
                            approvalTime: element.ApprovalTime,
                            approvalExpiryDate: element.ApprovalExpiryDate,
                            billingAmount: {
                                amount: element.BillingAmount.Amount,
                                currency: {
                                    currCode: element.BillingAmount.Currency.CurrCode,
                                    alphaCode: element.BillingAmount.Currency.AlphaCode,
                                },
                            },
                            actionCode: element.ActionCode,
                            responseCode: element.ResponseCode,
                            user: element.User,
                            acquirerIID: element.AcquirerIID,
                            merchantCode: element.MerchantCode,
                            rrn: element.Rrn,
                            transactionAmount: {
                                amount: element.TransactionAmount.amount,
                                currency: {
                                    currCode: element.TransactionAmount.Currency.CurrCode,
                                    alphaCode: element.TransactionAmount.Currency.AlphaCode,
                                },
                            },
                            transactionCode: element.TransactionCode,
                            mcc: element.Mcc,
                            responseSource: element.ResponseSource,
                            authorizationStatus: element.AuthorizationStatus,
                            authorizationStatusDate: element.AuthorizationStatusDate,
                            messageClass: element.MessageClass,
                            transactionLogId: element.TransactionLogId,
                            blockedAmount: {
                                amount: element.BlockedAmount.Amount,
                                currency: {
                                    currCode: element.BlockedAmount.Currency.CurrCode,
                                    alphaCode: element.BlockedAmount.Currency.AlphaCode,
                                },
                            },
                            subTransactionCode: element.SubTransactionCode,
                            transactionReferenceNumber: element.TransactionReferenceNumber,
                            originalBlockedAmount: {
                                amount: element.OriginalBlockedAmount.Amount,
                                currency: {
                                    currCode: element.OriginalBlockedAmount.Currency.CurrCode,
                                    alphaCode: element.OriginalBlockedAmount.Currency.AlphaCode,
                                },
                            },
                            cardAcceptorLocation: element.CardAcceptorLocation,
                            cardAcceptorId: element.CardAcceptorId,
                            cardAcceptorName: element.CardAcceptorName,
                            cardAcceptorCity: element.cardAcceptorCity,
                        },
                })),
            }
        );

    }

    cardRiskPreferencesInquiryReq(req: CardRiskPreferencesInquiryReqType): any {
        return ({
            cardId: req.cardId,
        });
    }

    cardRiskPreferencesInquiryRes(res: any): { body: CardRiskPreferencesInquiryResType } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        let formData = body.RiskPreferences.map(element => ({
            RestrictionPeriod: {
                DateTimeFrom: element.RestrictionPeriod?.DateTimeFrom,
                DateTimeTo: element.RestrictionPeriod?.DateTimeTo,
            },
            CountryRestrictions: {
                AllAllowed: element.CountryRestrictions?.AllAllowed,
                NoneAllowed: element.CountryRestrictions?.NoneAllowed,
                AllowedList: element.CountryRestrictions?.AllowedList,
            },
            MccRestrictions: {
                AllAllowed: element.MccRestrictions?.AllAllowed,
                NoneAllowed: element.MccRestrictions?.AllAllowed,
                AllowedList: element.MccRestrictions?.AllowedList,
            },
            TransactionTypeRestrictions: {
                AllAllowed: element.TransactionTypeRestrictions?.AllAllowed,
                NoneAllowed: element.TransactionTypeRestrictions?.NoneAllowed,
                AllowedList: element.TransactionTypeRestrictions?.AllowedList,
            },
        }));
        let countries = Util.Functions.getAllowedCountries(formData[0].CountryRestrictions);
        return ({
            withError: false,
            body: {
                DateTimeFrom: formData[0].RestrictionPeriod.DateTimeFrom,
                DateTimeTo: formData[0].RestrictionPeriod.DateTimeTo,
                allowedCountries: countries,
                transactions: {
                    atm: formData[0].TransactionTypeRestrictions.NoneAllowed === false ? formData[0].TransactionTypeRestrictions.AllowedList.indexOf('1') > -1 : false,
                    eComm: formData[0].TransactionTypeRestrictions.NoneAllowed === false ? formData[0].TransactionTypeRestrictions.AllowedList.indexOf('3') > -1 : false,
                },
            },
        });
    }

    cardRiskPreferencesManageReq(req) {
        if (req.CountryRestrictions[0] !== 'All') {
            req.CountryRestrictions.push('682');
        }
        return ({
            Vpan: req.Vpan,
            CustomerCode: req.CustomerCode,
            RiskPreference: {
                RestrictionPeriod: {
                    DateTimeFrom: req.DateTimeFrom,
                    DateTimeTo: req.DateTimeTo,
                },
                CountryRestrictions: {
                    AllAllowed: req.CountryRestrictions[0] === 'All' ? true : false,
                    NoneAllowed: req.CountryRestrictions.length === 0 ? true : false,
                    AllowedList: req.CountryRestrictions[0] === 'All' ? [] : req.CountryRestrictions,
                },
                MccRestrictions: {
                    AllAllowed: true,
                    NoneAllowed: false,
                    AllowedList: [],
                },
                TransactionTypeRestrictions: {
                    AllAllowed: req.TransactionTypeRestrictions.length === 4 ? true : false,
                    NoneAllowed: req.TransactionTypeRestrictions.length === 0 ? true : false,
                    AllowedList: req.TransactionTypeRestrictions,
                },
            },
            Action: 'AU',
        });
    }

    cardRiskPreferencesManageRes(res: any): { body: CardRiskPreferencesManageResType } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {},
        });
    }

    CardAuthParamUpdateReq(req: CardAuthParamUpdateReqType): any {
        return ({
            CardIdentifier: {
                Vpan: req.Vpan,
                SequenceNumber: 0,
                ExpiryDate: req.ExpiryDate,
            },
            AuthParamPosition: req.AuthParamPosition,
            AuthParamValue: req.AuthParamValue,
            Description: req.Description,
        });
    }

    CardAuthParamUpdateRes(res: any): { body: CardAuthParamUpdateResType } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {},
        });
    }

    cardPinManageReq(req: CardPinManageReqType): any {
        return ({
            Vpan: req.vPan,
            ExpiryDate: req.expiryDate,
            OldPin: req.oldPin,
            NewPin: req.newPin,
            CustomerCode: req.customerCode,
        });
    }

    cardPinManageRes(res: any): { body: CardPinManageResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            body: {},
        });

    }

    cardFailoverManageReq(req: CardFailoverManageReqType): any {
        return ({
            Vpan: req.Vpan,
            CustomerCode: req.CustomerCode,
            AccountPriorityEntryList: req.AccountPriorityEntryList.map(element => (
                {
                    AccountIdentifier: {
                        AccountNumber: element.AccountIdentifier.AccountNumber,
                        InstitutionCode: element.AccountIdentifier.InstitutionCode,
                    },
                    Priority: element.Priority,
                })),

        });

    }

    cardFailoverManageRes(res: any): { body: CardFailoverManageResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            body: {},
        });

    }

    cardIssuanceReq(req: CardIssuanceReqType): any {
        return ({
            UserId: req.userId,
            WalletNumber: req.walletNumber,
            CardProduct: req.cardProduct,
            CardType: req.cardType,
            EmbossingName: req.embossingName,
            ApplicationAddress: {
                addressLine1: req.applicationAddress.addressLine1,
                addressLine2: req.applicationAddress.addressLine2,
                addressLine3: req.applicationAddress.addressLine3,
                addressLine4: req.applicationAddress.addressLine4,
                addressLine5: req.applicationAddress.addressLine5,
                directions: req.applicationAddress.directions,
                City: req.applicationAddress.city || 'Riyadh',
                postalCode: req.applicationAddress.postalCode,
                province: req.applicationAddress.province,
                territory: req.applicationAddress.territory,
                state: req.applicationAddress.state,
                region: req.applicationAddress.region,
                county: req.applicationAddress.county,
                Country: req.applicationAddress.country || '682',
                PoBox: req.applicationAddress.PoBox,
                AddressRole: req.applicationAddress.addressRole || 0,

            },
        });
    }

    cardIssuanceRes(res: any): { body: CardIssuanceResType } & APIResponseType {
        const body = res.body;
        const header = res.header;

        const validate = this.validate(header);

        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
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
                    PVV: body.CardDetails.PVV,
                    UserData: body.CardDetails.UserData,
                    UserData1: body.CardDetails.UserData1,
                    UserData2: body.CardDetails.UserData2,
                    UserData3: body.CardDetails.UserData3,
                    UserData4: body.CardDetails.UserData4,
                    UserData5: body.CardDetails.UserData5,
                    Memo: body.CardDetails.Memo,
                    CardAuthorizationParameters: body.CardDetails.CardAuthorizationParameters?.map(element => ({
                        Position: element.Position,
                        Value: element.Value,
                    })),
                    L1numberNTitle: body.CardDetails.L1numberNTitle,
                    L1numberNFirstName: body.CardDetails.L1numberNFirstName,
                    L1numberNLastName: body.CardDetails.L1numberNLastName,
                },

            },
        });
    }

    cardIssuanceValidateReq(req: CardIssuanceValidateReqType): any {
        return ({
            cardProduct: req.cardProduct,
            cardType: req.cardType,
            consumerId: req.consumerId,
            embossingName: req.embossingName,
            transactionRequestType: req.txnRequestType,
            walletNumber: req.walletNumber,
        });
    }

    cardIssuanceValidateRes(res): any {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {
                feeAmt: body.fees[0].feeAmount.value,
                feeCurrency: body.fees[0].feeAmount.currency,
                vatAmt: body.fees[0].vatAmount.value,
                vatCurrency: body.fees[0].vatAmount.currency,
            },
        });
    }

    creditCardTransactionsInquiryReq(req: CreditCardTransactionsInquiryReqType): any {
        return ({
            cardId: req.cardId,
            pageSize: req.pageSize,
            pageNumber: req.pageNumber,
            transactionDateFrom: req.transactionDateFrom,
            transactionDateTo: req.transactionDateTo,
            transactionAmountFrom: req.transactionAmountFrom,
            transactionAmountTo: req.transactionAmountTo,
            ISOAlphaCodeList: req.ISOAlphaCodeList,
            transactionStatusList: req.transactionStatusList,
            rrn: req.rrn,
            itemId: req.itemId,
            postedFlag: req.postedFlag,
            creditDebitFlag: req.creditDebitFlag,
            mccList: req.mccList,

        });
    }

    creditCardTransactionsInquiryRes(res: any): { body: CreditCardTransactionsInquiryResType } & APIResponseType {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            body: {
                PageDetails: {
                    PageSize: body.PageDetails.PageSize,
                    TotalNumberOfResults: body.PageDetails.TotalNumberOfResults,
                    CurrentNumberOfResults: body.PageDetails.CurrentNumberOfResults,
                    TotalNumberOfPages: body.PageDetails.TotalNumberOfPages,
                    CurrentPageNumber: body.PageDetails.CurrentPageNumber,
                },
                CreditCardTransactionList: body.CreditCardTransactionList === null ? [] : body.CreditCardTransactionList.map(element => (
                    {
                        CreditTransactionDetails: {
                            ItemId: element.CreditTransactionDetails.ItemId,
                            TlogId: element.CreditTransactionDetails.TlogId,
                            AccountNumber: element.CreditTransactionDetails.AccountNumber,
                            ResponseCardIdentifier: {
                                MaskedPan: element.CreditTransactionDetails.ResponseCardIdentifier.MaskedPan ? element.CreditTransactionDetails.ResponseCardIdentifier.MaskedPan : '',
                                VPan: element.CreditTransactionDetails.ResponseCardIdentifier.VPan,
                                Seqno: element.CreditTransactionDetails.ResponseCardIdentifier.Seqno,
                            },
                            BillingAmount: {
                                Amount: element.CreditTransactionDetails.BillingAmount.Amount,
                                Currency: {
                                    CurrCode: element.CreditTransactionDetails.BillingAmount.Currency.CurrCode,
                                    AlphaCode: element.CreditTransactionDetails.BillingAmount.Currency.AlphaCode,
                                },
                            },
                            TransactionAmount: {
                                Amount: element.CreditTransactionDetails.TransactionAmount.Amount,
                                Currency: {
                                    CurrCode: element.CreditTransactionDetails.TransactionAmount.Currency.CurrCode,
                                    AlphaCode: element.CreditTransactionDetails.TransactionAmount.Currency.AlphaCode,
                                },
                            },
                            LocalDate: element.CreditTransactionDetails.LocalDate,
                            TransmissionDate: element.CreditTransactionDetails.TransmissionDate,
                            TransmissionTime: element.CreditTransactionDetails.TransmissionTime,
                            SystemDate: element.CreditTransactionDetails.SystemDate,
                            StatementDate: element.CreditTransactionDetails.StatementDate,
                            TransactionDate: element.CreditTransactionDetails.TransactionDate,
                            Description: element.CreditTransactionDetails.Description,
                            TransctionCode: element.CreditTransactionDetails.TransctionCode,
                            TransactionStatus: element.CreditTransactionDetails.TransactionStatus,
                            MessageClass: element.CreditTransactionDetails.MessageClass,
                            FunctionCode: element.CreditTransactionDetails.FunctionCode,
                            Mcc: element.CreditTransactionDetails.Mcc,
                            CardAcceptorId: element.CreditTransactionDetails.CardAcceptorId,
                            AcquirerId: element.CreditTransactionDetails.AcquirerId,
                            AcquirerCountry: element.CreditTransactionDetails.AcquirerCountry,

                            // AcquirerCountryDetails: {
                            //     IsoCode: element.CreditTransactionDetails.AcquirerCountryDetails.IsoCode,
                            //     Alpha3: element.CreditTransactionDetails.AcquirerCountryDetails.Alpha3,
                            //     Alpha2: element.CreditTransactionDetails.AcquirerCountryDetails.Alpha2,
                            //     DefaultCurrency: {
                            //         CurrCode: element.CreditTransactionDetails.AcquirerCountryDetails.DefaultCurrency.CurrCode,
                            //         AlphaCode: element.CreditTransactionDetails.AcquirerCountryDetails.DefaultCurrency.AlphaCode,
                            //     },
                            //     Description: element.CreditTransactionDetails.AcquirerCountryDetails.Description.map(innerElement => (
                            //         {
                            //             Language: innerElement.Language,
                            //             Description: innerElement.Description,
                            //         }
                            //     )),
                            // },
                            Posted: element.CreditTransactionDetails.Posted,
                            Stan: element.CreditTransactionDetails.Stan,
                            RetreivalReferenceNumber: element.CreditTransactionDetails.RetreivalReferenceNumber,
                            CardAcceptorLocation: element.CreditTransactionDetails.CardAcceptorLocation,
                            ItemType: element.CreditTransactionDetails.ItemType,
                            TerminalCode: element.CreditTransactionDetails.TerminalCode,
                            ApplicationRule: element.CreditTransactionDetails.ApplicationRule,
                            UserData: element.CreditTransactionDetails.UserData,
                            AuthorizationAccountNumber: element.CreditTransactionDetails.AuthorizationAccountNumber,
                            Description2: element.CreditTransactionDetails.Description2,
                            Description3: element.CreditTransactionDetails.Description3,
                            ItemCategory: {
                                CategoryCode: element.CreditTransactionDetails.ItemCategory ? (element.CreditTransactionDetails.ItemCategory.CategoryCode ? element.CreditTransactionDetails.ItemCategory.CategoryCode : null) : null,
                                LocaleDescriptionsList: element.CreditTransactionDetails.ItemCategory ? (element.CreditTransactionDetails.ItemCategory.LocaleDescriptionsList ? element.CreditTransactionDetails.ItemCategory.LocaleDescriptionsList.map(innerElement => (
                                    {
                                        Locale: innerElement.Locale,
                                        ShortDescription: innerElement.ShortDescription,
                                        Description: innerElement.Description,
                                    }
                                )) : null) : null,
                            },
                            ItemSrouce: element.CreditTransactionDetails.ItemSrouce,
                            ReferenceCode: element.CreditTransactionDetails.ReferenceCode,
                            ReferenceType: element.CreditTransactionDetails.ReferenceType,
                            CreditDebit: element.CreditTransactionDetails.CreditDebit,
                            CreditTransactionMarkup: {
                                MinimumMarkupAmount: {
                                    Amount: element.CreditTransactionDetails.CreditTransactionMarkup ? element.CreditTransactionDetails.CreditTransactionMarkup.MinimumMarkupAmount.Amount : null,
                                    Currency: {
                                        CurrCode: element.CreditTransactionDetails.CreditTransactionMarkup ? element.CreditTransactionDetails.CreditTransactionMarkup.MinimumMarkupAmount.Currency.CurrCode : null,
                                        AlphaCode: element.CreditTransactionDetails.CreditTransactionMarkup ? element.CreditTransactionDetails.CreditTransactionMarkup.MinimumMarkupAmount.Currency.AlphaCode : null,
                                    },
                                },
                                MarkupPercentage: element.CreditTransactionDetails.CreditTransactionMarkup ? element.CreditTransactionDetails.CreditTransactionMarkup.MinimumMarkupAmount.MarkupPercentage : null,
                                MarkupAmount: element.CreditTransactionDetails.CreditTransactionMarkup ? element.CreditTransactionDetails.CreditTransactionMarkup.MinimumMarkupAmount.MarkupAmount : null,
                                ConversionRate: element.CreditTransactionDetails.CreditTransactionMarkup ? element.CreditTransactionDetails.CreditTransactionMarkup.MinimumMarkupAmount.ConversionRate : null,
                            },
                        },
                        AdditionalTransactionDetails: {
                            ApprovalCode: element.AdditionalTransactionDetails ? element.AdditionalTransactionDetails.ApprovalCode : null,
                            CardAcceptorName: element.AdditionalTransactionDetails ? element.AdditionalTransactionDetails.CardAcceptorName : null,
                            CardAcceptorCity: element.AdditionalTransactionDetails ? element.AdditionalTransactionDetails.CardAcceptorCity : null,
                        },

                    }

                )),
            },
        });
    }

    creditCardStatusUpdateInquiryRes(res: any): { body: CreditCardStatusUpdateInquiryResType } & APIResponseType {
        return ({
            body: res,
        });

    }


    creditCardStatusUpdateInquiryReq(req: CreditCardStatusUpdateInquiryReqType): any {

        return ({
            CardIdentifier: {
                Vpan: req.CardIdentifier.Vpan,
                SequenceNumber: req.CardIdentifier.SequenceNumber,
                ExpiryDate: req.CardIdentifier.ExpiryDate,
            },
            NewStatus: req.NewStatus,
            ForceUpdate: req.ForceUpdate,
            User: req.User,
            Description: req.Description,
            RequestSource: req.RequestSource,
            UpdateAllCards: req.UpdateAllCards,
        });
    }

    forexRateReq(req: ForexRateReqType) {
        return ({
            institutionCode: req.code || '0001',
            sourceAmount: req.sourceAmount,
            sourceCurrency: req.sourceCurrency,
            destinationCurrency: req.destinationCurrency,
        });
    }

    forexRateRes(res) {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        console.log('---->', body);
        return ({
            withError: false,
            body: {
                sourceAmount: body.SourceAmount.Amount,
                sourceCurrency: body.SourceAmount.Currency.AlphaCode,
                sourceCurrencyCode: body.SourceAmount.Currency.CurrCode,
                destinationAmount: body.DestinationAmount.Amount,
                destinationCurrency: body.DestinationAmount.Currency.AlphaCode,
                destinationCurrencyCode: body.DestinationAmount.Currency.CurrCode,
            },
        });
    }

    validateCardLoadReq(req: ValidateCardLoadReqType) {
        return ({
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
        });
    }

    validateCardLoadRes(res) {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {
                feeAmount: {
                    currency: body.feeAmount.currency,
                    value: body.feeAmount.value,
                },
                vatAmount: {
                    currency: body.vatAmount.currency,
                    value: body.vatAmount.value,
                },
                exchangeRate: body.exchangeRate,
                sourceAmount: {
                    currency: body.sourceAmount.currency,
                    value: body.sourceAmount.value,
                },

            },
        });
    }

    executeCardLoadReq(req: ExecuteCardLoadReqType) {
        return ({

            targetCardVPAN: req.targetCardVPAN,
            sourceWalletNumber: req.sourceWalletNumber,
            targetAmount: {
                currency: req.targetAmount.currency,
                value: req.targetAmount.value,
            },
            transactionRequestType: req.transactionRequestType,
            AccountNumber: req.accountNumber,
        });


    }

    executeCardLoadRes(res) {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {},
        });
    }


    validateCardUnLoadReq(req: ValidateCardUnLoadReqType) {
        return ({
            // Vpan: req.vpan,
            // CustomerCode: req.customerCode,
            // TransactionAmount: {
            //     Amount: req.transactionAmount,
            //     Currency: {
            //         AlphaCode: req.transactionCurrency,
            //     },
            // },
            // ItemReferenceCode: req.refCode,
            // Description: req.description,
            // ExternalAccountDetails: {
            //     Action: 'U',
            //     AccountNumber: req.walletNum,
            //     AccountCurrency: {
            //         AlphaCode: 'SAR',
            //     },
            // },

            sourceCardVPAN: req.sourceCardVPAN,
            targetWallet: req.targetWallet,
            sourceAmount: {
                currency: req.sourceAmount.currency,
                value: req.sourceAmount.value,
            },
            transactionRequestType: req.transactionRequestType,
            AccountNumber: req.AccountNumber,
        });
    }

    validateCardUnLoadRes(res) {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {

                targetAmount: {
                    currency: body.targetAmount.currency,
                    value: body.targetAmount.value,
                },
                exchangeRate: body.exchangeRate,
                feeAmount: {
                    currency: body.feeAmount.currency,
                    value: body.feeAmount.value,
                },
                vatAmount: {
                    currency: body.vatAmount.currency,
                    value: body.vatAmount.value,
                },
            },
        });
    }

    executeCardUnLoadReq(req: ExecuteCardUnLoadReqType) {
        return ({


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
        });
    }

    executeCardUnLoadRes(res) {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {},
        });
    }

    cardExchangeCurrencyReq(req: CardExchangeCurrencyReqType) {
        return ({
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
        });
    }

    cardExchangeCurrencyRes(res) {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: body,
        });
    }

    addCardAccountCurrencyReq(req: AddCardAccountCurrencyReqType) {
        return ({
            Vpan: req.vpan,
            AddedCurrency: req.addedCurrency,
            WalletNumber: req.walletNumber,
            WalletCurrency: req.walletCurrency,
        });
    };

    addCardAccountCurrencyRes(res) {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: body,
        });
    };

    getCardAllowedCurrencyReqType(req: GetCardAllowedCurrencyReqType) {
        return ({
            Vpan: req.vpan,
        });
    };

    getCardAllowedCurrencyResType(res) {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {
                currenciesList: body.currencyAndFeesDetailsList.map(currency => {
                    return ({
                        code: currency.Currency?.AlphaCode,
                        feeAmount: currency.FeeAmount?.Amount,
                        feeCurrency: currency.FeeAmount?.Currency?.AlphaCode,
                    });

                }),
            },
        });
    };

    removeCardAccountCurrencyReq(req: RemoveCardAccountCurrencyReqType) {
        return ({
            Vpan: req.vpan,
            AccountNumber: req.accountNumber,
        });
    };

    removeCardAccountCurrencyRes(res) {
        const body = res.body;
        const header = res.header;
        const validate = this.validate(header);
        if (validate !== null) {
            return ({
                withError: true,
                errorCode: validate,
                body: null,
            });
        }
        return ({
            withError: false,
            body: {},
        });
    };

}

export default CardsMapping;
