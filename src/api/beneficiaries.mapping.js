// @flow
import type {APIResponseStructureType, APIResponseType, WalletTypes} from '../util/types';
import type {
    GetConsumerDetailsResType,
    GetConsumerProfileDisplayDetailsReqType,
    GetConsumerProfileDisplayDetailsResType,
    GetWalletConsumedLimitReqType,
    UpdateProfileDetailsReqType,
    UpdateProfileDetailsResType,
} from './consumerMng.types';
import type {GetBeneficiariesResType} from './beneficiaries.types';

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
}

export default BeneficiariesMapping;
