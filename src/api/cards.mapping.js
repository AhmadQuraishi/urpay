// @flow
import type {APIResponseStructureType, APIResponseType, WalletTypes} from '../util/types';
import type {
    GetCardsDetailsResType, GetCardsDetailsReqType,
    GetCardsListInquiryReqType, GetCardsListInquiryResType,
    GetCardFeeResType, GetCardFeeReqType,
    GetCardEmbossingInfoResType, GetCardEmbossingInfoReqType,
    CardManageResType, CardManageReqType

} from './cards.types';


class CardsMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }

    getCardsDetailsReq(req: GetCardsDetailsReqType): any {
        return ({
            cardId: req.cardId,
            customerCode: req.customerCode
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

                    accountDetailsList: body.AccountDetailsList.map(x => (
                        {
                            accountDetails:
                                {
                                    institutionCode: x.AccountDetails.InstitutionCode
                                    , accountNumber: x.AccountDetails.AccountNumber,
                                    currency: {
                                        currCode: x.AccountDetails.Currency.CurrCode,
                                        alphaCode: x.AccountDetails.Currency.AlphaCode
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
                                    userData5: x.AccountDetails.UserData5
                                }
                        })),
                    cardDetailsList: body.CardDetailsList.map(elm => ({
                        cardDetails: {
                            responseCardIdentifier: {
                                pan: elm.CardDetails.ResponseCardIdentifier.Pan,
                                maskedPan: elm.CardDetails.ResponseCardIdentifier.MaskedPan,
                                vPan: elm.CardDetails.ResponseCardIdentifier.VPan,
                                seqno: elm.CardDetails.ResponseCardIdentifier.Seqno
                            },
                            expiryDate: elm.CardDetails.ExpiryDate,
                            effectiveDate: elm.CardDetails.EffectiveDate,
                            cardStatus: elm.CardDetails.CardStatus,
                            oldPlasticExpiryDate: elm.CardDetails.OldPlasticExpiryDate,
                            oldPlasticCardStatus: elm.CardDetails.OldPlasticCardStatus,
                            embossingName: elm.CardDetails.EmbossingName,
                            title: elm.CardDetails.Title,
                            firstName: elm.CardDetails.FirstName,
                            lastName: elm.CardDetails.LastName,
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
                            cardAuthorizationParameters: elm.CardDetails.CardAuthorizationParameters.map(element => (
                                {
                                    position: element.Position,
                                    value: element.Value
                                }))
                            ,
                            l10NTitle: elm.CardDetails.L10NTitle,
                            l10NFirstName: elm.CardDetails.L10NFirstName,
                            l10NLastName: elm.CardDetails.L10NLastName
                        },
                        cardPinDetailsList: elm.CardPinDetailsList.map(xyz => ({
                            pinTries: xyz.PinTries,
                            pinType: xyz.PinType,
                            dateSet: xyz.DateSet,
                            dateChanged: xyz.DateChanged
                        })),
                        cardProduct: {
                            institutionCode: elm.CardProduct.InstitutionCode,
                            productCode: elm.CardProduct.ProductCode,
                            description: elm.CardProduct.Description,
                            bin: elm.CardProduct.Bin,
                            deniedServices: elm.CardProduct.DeniedServices,
                            localeDescriptionsList: elm.CardProduct.LocaleDescriptionsList.map(asd => (
                                {
                                    locale: asd.Locale,
                                    shortDescription: asd.ShortDescription,
                                    description: asd.Description
                                }))


                        }
                    }))
                },
            }
        );
    }

    getCardsListInquiryReq(req: GetCardsListInquiryReqType): any {
        return ({
            consumerId: req.consumerId
        });
    }

    getCardsListInquiryRes(res: any): { body: GetCardsListInquiryResType } & APIResponseType {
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
                    cardDetailsList: body.CardDetailsList.map(x => ({
                        cardDetails: {
                            responseCardIdentifier: {
                                pan: x.CardDetails.ResponseCardIdentifier.Pan,
                                maskedPan: x.CardDetails.ResponseCardIdentifier.MaskedPan,
                                vPan: x.CardDetails.ResponseCardIdentifier.VPan,
                                seqno: x.CardDetails.ResponseCardIdentifier.Seqno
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
                            cardAuthorizationParameters: x.CardDetails.CardAuthorizationParameters.map(elm => (
                                {
                                    position: elm.Position,
                                    value: elm.Value
                                }))
                            ,
                            l10NTitle: x.CardDetails.L10NTitle,
                            l10NFirstName: x.CardDetails.L10NFirstName,
                            l10NLastName: x.CardDetails.L10NLastName
                        }
                    }))

                },
            }
        );
    }

    getCardFeeReq(req: GetCardFeeReqType): any {
        return ({
            cardProductCode: req.CardProductCode,
            feeCode: req.FeeCode,
            vpan: req.Vpan,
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
                        pan: body.ResponseCardIdentifier.Pan,
                        maskedPan: body.ResponseCardIdentifier.MaskedPan,
                        vPan: body.ResponseCardIdentifier.VPan,
                        seqno: body.ResponseCardIdentifier.Seqno
                    },
                    applicableFeeList: body.ApplicableFeeList.map(elm => ({
                        feeProfileCode: elm.FeeProfileCode,
                        feeProfileDescription: elm.FeeProfileDescription,
                        feeOperation: {
                            feeCode: elm.FeeOperation.FeeCode,
                            description: elm.FeeOperation.Description,
                            cyclic: elm.FeeOperation.Cyclic
                        },
                        description: elm.Description,
                        cycleDetails: {
                            code: elm.CycleDetails.Code,
                            description: elm.CycleDetails.Description,
                            cycleBase: elm.CycleDetails.CycleBase,
                            cycleMultiplier: elm.CycleDetails.CycleMultiplier,
                            cycleStart: elm.CycleDetails.CycleStart,
                            cycleDay: elm.CycleDetails.CycleDay,
                            cycleMonth: elm.CycleDetails.CycleMonth
                        },
                        feeDateField: elm.FeeDateField,
                        feeAmount: elm.FeeAmount,
                        supplementaryFeeAmount: elm.SupplementaryFeeAmount,
                        additionalConditionList: elm.AdditionalConditionList.map(x => ({
                            conditionCode: x.ConditionCode,
                            conditionValue: x.ConditionValue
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
                                    overrideValue: l.OverrideValue
                                }))

                        }))

                    }))


                },
            }
        );
    }

    getCardsEmbossingInfosReq(req: GetCardEmbossingInfoReqType): any {
        return ({
            customerCode: res.CustomerCode,
            vpan:res.Vpan,
            sequenceNumber: res.SequenceNumber,
            expiryDate: res.ExpiryDate,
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
                    cvv2:body.Cvv2,
                    iCvv: body.iCvv,
                    pvv: body.Pvv

                },
            }
        );
    }


    cardManageRes(res: any): { body: CardManageResType } & APIResponseType{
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
                        typeId:body.CustomerDetails.TypeId ,
                        preferredLanguage: body.CustomerDetails.P,
                        externalCustomerCode: body.CustomerDetails.ExternalCustomerCode,
                        title: body.CustomerDetails.Title,
                        firstName: body.CustomerDetails.FirstName,
                        lastName:body.CustomerDetails.LastName,
                        dateOfBirth: body.CustomerDetails.DateOfBirth,//date
                        userData1:body.CustomerDetails.UserData1,
                        userData2: body.CustomerDetails.UserData2,
                        userData3: body.CustomerDetails.UserData3,
                        userData4: body.CustomerDetails.UserData4,
                        customerSegment: body.CustomerDetails.CustomerSegment
                    },
                    accountDetailsList:body.AccountDetailsList.map(elm=>({

                        institutionCode: elm.InstitutionCode,
                        accountNumber:  elm.AccountNumber,
                        currency: {
                            currCode:  elm.Currency.CurrCode,
                            alphaCode:  elm.Currency.AlphaCode
                        },
                        accountTypeCode:  elm.AccountTypeCode,
                        classId:  elm.ClassId,
                        accountStatus:  elm.AccountStatus,
                        vipFlag:  elm.VipFlag,
                        blockedAmount:  elm.BlockedAmount,
                        unclearCredit:  elm.UnclearCredit,
                        availableBalance:  elm.AvailableBalance,
                        availableBalanceToSpend:  elm.AvailableBalanceToSpend,
                        creditLimit:  elm.CreditLimit,
                        remainingCashLimit: elm.RemainingCashLimit,
                        userData1:  elm.UserData1,
                        userData2:  elm.UserData2,
                        userData3:  elm.UserData3,
                        userData4:  elm.UserData4,
                        userData5:  elm.UserData5

                    })),
                    cardDetailsList:body.CardDetailsList.map(x=>({

                        cardDetails: x.CardDetails.map(elm=>({
                            responseCardIdentifier: {
                                maskedPan: elm.ResponseCardIdentifier.MaskedPan,
                                vPan: elm.ResponseCardIdentifier.VPan,
                                seqno: elm.ResponseCardIdentifier.Seqno
                            },
                            expiryDate:elm.ExpiryDate,//date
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
                            serviceCode:elm.ServiceCode,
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
                            memo:elm.Memo,
                            cardAuthorizationParameters:elm.CardAuthorizationParameters.map(x=>(
                                { position: x.Position,
                                value: x.Value}))
                               ,
                            l10NTitle: elm.L10NTitle,
                            l10NFirstName: elm.L10NFirstName,
                            l10NLastName: elm.L10NLastName})),
                        cardProduct: {
                            institutionCode: elm.CardProduct.InstitutionCode,
                            productCode: elm.CardProduct.ProductCode,
                            description: elm.CardProduct.Description,
                            bin: elm.CardProduct.Bin,
                            deniedServices:  elm.CardProduct.DeniedServices.map(el=>({el})),
                            localeDescriptionsList:elm.CardProduct.LocaleDescriptionsList.map(y=>({
                                locale: y.Locale,
                                shortDescription: y.ShortDescription,
                                description: y.Description
                            }))

                        }
                    }))


                },
            }
        );


    }

    cardManageReq(res: any): { body: CardManageReqType } & APIResponseType{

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
                    action: body.Action,
                    institutionCode: body.InstitutionCode,
                    vPan: body.VPan,
                    customerCode: body.CustomerCode
                },
            }
        );

    }
}

export default CardsMapping;
