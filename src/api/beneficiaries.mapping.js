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

    }

    getBeneficiariesRes(res: any): { body: GetBeneficiariesResType } & APIResponseType {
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
                body:,
            }
        );
    }
}

export default BeneficiariesMapping;
