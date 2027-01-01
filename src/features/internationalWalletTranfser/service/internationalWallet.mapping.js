import type {APIResponseStructureType, APIResponseType} from 'src/util/types';
import type {GetInternationalWalletsResType} from './internationalWallet.types';

class InternationalWalletMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getWalletsRes(
    res: any
  ): {body: GetInternationalWalletsResType | null} & APIResponseType {
    let body = res.body;
    const header = res.header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    if (body?.walletsConfiguration?.length) {
      if (body?.walletsConfiguration?.length) {
        body.walletsConfiguration = body.walletsConfiguration.map((wallet) => {
          let parsedAttributes: any = undefined;

          if (wallet?.requiredAttributes) {
            try {
              parsedAttributes =
                typeof wallet.requiredAttributes === 'string'
                  ? JSON.parse(wallet.requiredAttributes)
                  : wallet.requiredAttributes;
            } catch (e) {
              parsedAttributes = wallet.requiredAttributes;
            }
          }

          return {
            ...wallet,
            requiredAttributes: parsedAttributes,
          };
        });
      }
    }

    return body;
  }

  getGenericResponse(res) {
    const body = res.body;
    const header = res.header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return body;
  }
}

export default InternationalWalletMapping;
