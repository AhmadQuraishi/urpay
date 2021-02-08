// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
    CreateBeneficiaryReqType,
    CreateBeneficiaryResType,
    DeleteBeneficiaryReqType, DeleteBeneficiaryResType,
    GetBeneficiariesResType, ValidateBeneficiaryReqType, ValidateBeneficiaryResType,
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
                    beneficiariesList: body.beneficiaries.map(x => {
                        return ({
                            fullName: x.nickName,
                            accountHolderName: x.accountHolderName,
                            bankCode: x.bankCode,
                            bankName: x.bankName,
                            branchCode: x.branchCode,
                            branchName: x.branchName,
                            iban: x.iban,
                            id: x.id,
                            mobile: x.mobile,
                            nickName: x.nickName,
                            partyId: x.partyId,
                            relationship: x.relationship,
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
}

export default BeneficiariesMapping;
