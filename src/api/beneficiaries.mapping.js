// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
    CreateBeneficiaryReqType,
    CreateBeneficiaryResType,
    DeleteBeneficiaryReqType,
    DeleteBeneficiaryResType,
    GetBeneficiariesResType,
    GetBeneficiaryDetailsReqType,
    GetBeneficiaryDetailsResType,
    ValidateBeneficiaryReqType,
    ValidateBeneficiaryResType,
} from './beneficiaries.types';

class BeneficiariesMapping {
    validate: (res: APIResponseStructureType)=>*;

    constructor(validateFun: any) {
        this.validate = validateFun;
    }


    getBeneficiariesReq(req: any) {
        return req;
    }

    getBeneficiariesRes(res: any): { body: GetBeneficiariesResType | null } & APIResponseType {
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
                    count: body.count,
                    beneficiariesList: body.count === 0 ? [] : body.beneficiaries.map(x => {
                        return ({
                            fullName: x.nickName,
                            accountHolderName: x.accountHolderName,
                            bankCode: x.bankCode,
                            bankName: x.bankName,
                            branchCode: x.branchCode,
                            branchName: x.branchName,
                            countryCode: x.countryCode,
                            iban: x.iban,
                            id: x.id,
                            mobile: x.mobile,
                            nickName: x.nickName,
                            partyId: x.partyId,
                            relationship: x.relationship,
                            deliveryOption:x.deliveryOption,
                            status: x.status,
                            type: x.type,
                            userId: x.userId,
                        });
                    }),
                },
            }
        );
    }


    createBeneficiaryReq(req: CreateBeneficiaryReqType): * {
        return {
            accountHolderName: req.accountHolderName,
            bankId: req.bankId,
            branchCode: req.branchCode,
            branchName: req.branchName,
            iban: req.iban,
            mobile: req.mobile,
            nickName: req.nickName,
            relationship: req.relationship,
            type: req.type,
            address: req.address,
            citizenship: req.citizenship,
            city: req.city,
            countryCode: req.countryCode,
            countryOfBirth: req.countryOfBirth,
            receiverCurrency: req.currency,
            dob: req.dob,
            fatherName: req.fatherName,
            firstName: req.firstName,
            grandFatherName: req.grandFatherName,
            idIssuanceCountry: req.idIssuanceCountry,
            idNumber: req.idNumber,
            idType: req.idType,
            lastName: req.lastName,
            occupation: req.occupation,
            receiverPhoneCountryCode: req.receiverPhoneCountryCode,
            otherRelationship: req.otherRelationship,
            purposeOfTransaction: req.purposeOfTransaction,
            deliveryOption: req.deliveryOption,
            agentId: req.agentId,
            dynamicFields: {
                keyValuePair: req?.dynamicFields?.keyValuePair,
            },
        };
    }

    createBeneficiaryRes(res: any): { body: CreateBeneficiaryResType | null } & APIResponseType {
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
                    id: body.beneficiaryId,
                },
            }
        );
    }

    deleteBeneficiaryReq(req: DeleteBeneficiaryReqType): * {
        return {
            beneficiaryId: req.id,
        };
    }

    deleteBeneficiaryRes(res: any): { body: DeleteBeneficiaryResType | null } & APIResponseType {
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

    validateBeneficiaryReq(req: ValidateBeneficiaryReqType): * {
        return {
            accountHolderName: req.accountHolderName,
            bankId: req.bankId,
            branchCode: req.branchCode,
            branchName: req.branchName,
            iban: req.iban,
            mobile: req.mobile,
            nickName: req.nickName,
            relationship: req.relationship,
            type: req.type,
        };
    }

    validateBeneficiaryRes(res: any): { body: ValidateBeneficiaryResType | null } & APIResponseType {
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

    getBeneficiaryDetailsReq(req: GetBeneficiaryDetailsReqType): * {
        return {};
    }

    getBeneficiaryDetailsRes(res: any): { body: GetBeneficiaryDetailsResType | null } & APIResponseType {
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
                    accountHolderName: body.accountHolderName,
                    bankCode: body.bankCode,
                    bankName: body.bankName,
                    branchCode: body.branchCode,
                    branchName: body.branchName,
                    iban: body.iban,
                    id: body.id,
                    mobile: body.mobile,
                    nickName: body.nickName,
                    partyId: body.partyId,
                    relationship: body.relationship,
                    status: body.status,
                    type: body.type,
                    userId: body.userId,
                    fullName: body.fullName,
                    address: body.address,
                    citizenship: body.citizenship,
                    city: body.city,
                    countryCode: body.countryCode,
                    countryOfBirth: body.countryOfBirth,
                    currency: body.receiverCurrency,
                    dob: body.do,
                    fatherName: body.fatherName,
                    firstName: body.firstName,
                    grandFatherName: body.grandFatherName,
                    idIssuanceCountry: body.idIssuanceCountry,
                    idNumber: body.idNumber,
                    idType: body.idType,
                    lastName: body.lastName,
                    occupation: body.occupation,
                    otherRelationship: body.otherRelationship,
                    purposeOfTransaction: body.purposeOfTransaction,
                    deliveryOption: body.deliveryOption,
                    agentId: body.agentId,
                    dynamicFields: body?.dynamicFields?.keyValuePair.map(x => (x)),
                },
            }
        );
    }
}

export default BeneficiariesMapping;
