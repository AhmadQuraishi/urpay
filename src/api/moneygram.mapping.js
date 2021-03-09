import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
    GetMoneyGramBeneficiaryDynamicFieldsReqType,
    GetMoneyGramBeneficiaryDynamicFieldsResType,
    GetMoneyGramLookupReqType,
    GetMoneyGramLookupResType,
    ValidateMoneyGramTransferReqType,
    ValidateMoneyGramTransferResType,
} from './moneygram.types';


class MoneyGramMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }

    getMoneyGramBeneficiaryDynamicFieldsReq(req: GetMoneyGramBeneficiaryDynamicFieldsReqType): any {
        return ({
            receiveCountry: req.receiveCountry,
            deliveryOption: req.deliveryOption,
            receiveCurrency: req.receiveCurrency,
        });
    }

    getMoneyGramBeneficiaryDynamicFieldsRes(res: any): { body: GetMoneyGramBeneficiaryDynamicFieldsResType } & APIResponseType {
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
            body: body.map(element => (
                {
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
                        enumeratedValueInfo: element.enumeratedValues.enumeratedValueInfo.map(innerElement => ({

                            value: innerElement.value,
                            label: innerElement.label,
                        })),
                    },

                })),
        });


    }

    getMoneyGramLookupReq(req: GetMoneyGramLookupReqType): any {
        return ({
            countryCode: req.countryCode,
            returnCountriesList: req.returnCountriesList,
            returnCountryCurrenciesList: req.returnCountryCurrenciesList,
            returnStatesList: req.returnStatesList,
            returnCurrenciesList: req.returnCurrenciesList,
            returnDeliveryOptionsList: req.returnDeliveryOptionsList,
        });
    }

    getMoneyGramLookupRes(res: any): { body: GetMoneyGramBeneficiaryDynamicFieldsResType } & APIResponseType {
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
                countriesList: body.countriesList?.map(element => ({
                    baseReceiveCurrency: element.baseReceiveCurrency,
                    countryCode: element.countryCode,
                    countryLegacyCode: element.countryLegacyCode,
                    countryName: element.countryName,
                    directedSendCountry: element.directedSendCountry === 'Y',
                    isZipCodeRequired: element.isZipCodeRequired === 'Y',
                    mgDirectedSendCountry: element.mgDirectedSendCountry === 'Y',
                    receiveActive: element.receiveActive === 'Y',
                    sendActive: element.sendActive === 'Y',
                }))
                ,
                countryCurrenciesList: body.countryCurrenciesList?.map(element => ({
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
                }))
                ,
                statesList: body.statesList?.map(element => ({
                    countryCode: element.countryCode,
                    stateProvinceCode: element.stateProvinceCode,
                    stateProvinceName: element.stateProvinceName,
                }))
                ,
                currenciesList: body.currenciesList?.map(element => ({
                    currencyCode: element.currencyCode,
                    currencyName: element.currencyName,
                    currencyPrecision: element.currencyPrecision,
                }))
                ,
                deliveryOptionsList: body.deliveryOptionsList?.map(element => ({
                    deliveryOption: element.deliveryOption,
                    deliveryOptionId: element.deliveryOptionId,
                    deliveryOptionName: element.deliveryOptionName,
                    dssOption: element.dssOption,
                })),
            },
        });


    }

    validateMoneyGramTransferReq(req: ValidateMoneyGramTransferReqType): any {
        return ({
            request: {
                sourceConsumerId: req.sourceConsumerId,
                sourceWalletNumber: req.sourceWalletNumber,
                deliveryOption: req.deliveryOption,
                sendAmount: req.sendAmount,
                sendCurrency: req.sendCurrency,
                transactionRequestType: req.transactionRequestType,
                promoCode: req.promoCode,
                purposeOfTransaction: req.purposeOfTransaction,
                sourceOfIncome: req.sourceOfIncome,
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
                receiverDynamicFields: {
                    keyValuePair: req.receiverDynamicFields.keyValuePair.map(element => ({

                        fieldName: element.fieldName,
                        fieldValue: element.fieldValue,
                    })),

                },
            },

        });

    }

    validateMoneyGramTransferRes(res: any): { body: ValidateMoneyGramTransferResType } & APIResponseType {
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
                sourceWalletNumber: body.sourceWalletNumber,
                transactionRequestType: body.transactionRequestType,
                promoCode: body.promoCode,
                deliveryOption: body.deliveryOption,
                receiveCountry: body.receiveCountry,
                receiveCurrency: body.receiveCurrency,
                destinationState: body.destinationState,
                mgiTransactionSessionID: body.mgiTransactionSessionID,
                purposeOfTransaction: body.purposeOfTransaction,
                senderIntendedUseOfMGIServices: body.senderIntendedUseOfMGIServices,
                receiverInfo: {
                    firstName: body.receiverInfo.firstName,
                    middleName: body.receiverInfo.middleName,
                    lastName: body.receiverInfo.lastName,
                    lastName2: body.receiverInfo.lastName2,
                    address: body.receiverInfo.address,
                    city: body.receiverInfo.city,
                    phoneNumber: body.receiverInfo.phoneNumber,
                    dob: body.receiverInfo.dob,
                    countryOfBirth: body.receiverInfo.countryOfBirth,
                    citizenship: body.receiverInfo.citizenship,
                    idNumber: body.receiverInfo.idNumber,
                    idType: body.receiverInfo.idType,
                    idIssuanceCountry: body,
                    occupation: body.receiverInfo.occupation,
                    relationship: body.receiverInfo.relationship,
                    dynamicFields: {
                        keyValuePair: body.receiverInfo.dynamicFields.keyValuePair.map(element => ({

                            fieldName: element.fieldName,
                            fieldValue: element.fieldValue,

                        })),
                    },
                },
                senderInfo: {
                    firstName: body.senderInfo.firstName,
                    lastName: body.senderInfo.lastName,
                    address: body.senderInfo.address,
                    city: body.senderInfo.city,
                    phoneNumber: body.senderInfo.phoneNumber,
                    country: body.senderInfo.country,
                    occupation: body.senderInfo.occupation,
                    idNumber: body.senderInfo.idNumber,
                    idType: body.senderInfo.idType,
                    idIssuanceCountry: body.senderInfo.idIssuanceCountry,
                    dob: body.senderInfo.dob,
                    countryOfBirth: body.senderInfo.countryOfBirth,
                    nationality: body.senderInfo.nationality,
                    gender: body.senderInfo.gender,
                    sourceOfIncome: body.senderInfo.sourceOfIncome,
                },
                feeInfo: {
                    exchangeRateApplied: body.feeInfo.exchangeRateApplied,
                    sendAmounts: {
                        sendAmount: body.feeInfo.sendAmounts.sendAmount,
                        sendCurrency: body.feeInfo.sendAmounts.sendCurrency,
                        totalSendFees: body.feeInfo.sendAmounts.totalSendFees,
                        totalDiscountAmount: body.feeInfo.sendAmounts.totalDiscountAmount,
                        totalSendTaxes: body.feeInfo.sendAmounts.totalSendFees,
                        totalAmountToCollect: body.feeInfo.sendAmounts.totalAmountToCollect,
                    },
                    receiveAmounts: {
                        payoutCurrency: body.feeInfo.receiveAmounts.payoutCurrency,
                        totalReceiveFees: body.feeInfo.receiveAmounts.totalReceiveFees,
                        totalReceiveTaxes: body.feeInfo.receiveAmounts.totalReceiveTaxes,
                        totalReceiveAmount: body.feeInfo.receiveAmounts.totalReceiveAmount,
                    },
                },
            }
            ,
        });
    }

}


export default MoneyGramMapping;
