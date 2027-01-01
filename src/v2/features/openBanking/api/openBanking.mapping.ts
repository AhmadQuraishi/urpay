import type { APIResponseStructureType, APIResponseType } from 'src/util/types';
import { dateServerFormat } from 'src/util/dateUtil';

import type { getConsentDataReqType, DashBoardReqType } from '../types';

class OpenBankingConsentMapping {
  validate: (res: APIResponseStructureType['header']) => any;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  consentDataReq(req: getConsentDataReqType) {
    return {
      consentIdentity: req.consentIdentity,
    };
  }

  consentDashBoardDataReq(req: DashBoardReqType) {
    return {
      MaxRecs: req?.limit,
      Offset: req?.offset,
      Status: req?.status,
      FromCreationDate: req?.fromCreationDate
        ? `${dateServerFormat(req.fromCreationDate)}T00:00:00.000Z`
        : undefined,
      ToCreationDate: req?.toCreationDate
        ? `${dateServerFormat(req.toCreationDate)}T23:59:59.999Z`
        : undefined,
      TPPId: req?.TPPId,
    };
  }

  // xConsentToken comes back as an HTTP header, not in the body, so it is
  // merged into the body - /authorize and /revoke cannot be sent without it.
  consentDataRes(res: any): APIResponseType {
    const header = res?.header;
    const validate = this.validate(header);
    const xConsentToken = res?.http_header?.xConsentToken;

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: { ...res?.body, xConsentToken },
    };
  }

  consentDashBoardDataRes(res: any): APIResponseType {
    const header = res?.header;
    const validate = this.validate(header);
    const xConsentToken = res?.http_header?.xConsentToken;

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: { ...res?.body, xConsentToken },
    };
  }

  updateConsentDataRes(res: any): APIResponseType {
    const header = res?.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: res?.body,
    };
  }

  // Pagination is returned at the envelope root (beside body), so it is
  // surfaced next to the body - the tab counts and "load more" depend on it.
  dashBoardRes(res: any): APIResponseType & { pagination?: any } {
    const header = res?.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: res?.body,
      pagination: res?.Pagination,
    };
  }

  revokeRes(res: any): APIResponseType {
    const header = res?.header;
    const validate = this.validate(header);

    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }

    return {
      withError: false,
      body: res?.body,
    };
  }
}

export default OpenBankingConsentMapping;
