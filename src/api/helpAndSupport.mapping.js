// @flow
import type {APIResponseStructureType, APIResponseType} from '../util/types';
import type {
  CreateCaseRequestType,
  CreateCaseResType,
  GetCaseListResType,
  RetreiveCaseRequestType,
  RetrieveCaseResType,
} from './helpAndSupport.types';

class HelpAndSupportMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  createCaseReq(req: CreateCaseRequestType) {
    return {
      classificationCode: req.classificationCode,
      caseDescription: req.caseDescription,
      attributes: req.attributes,
    };
  }

  createCaseRes(
    res: APIResponseStructureType
  ): {body: CreateCaseResType | null} & APIResponseType {
    const header = res.header;
    const body = res.body;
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
      body: {
        header: header,
        body: {
          caseNumber: body?.caseNumber,
        },
      },
    };
  }

  cancelTicketReq(req: any) {
    return {
      caseNumber: req.caseNumber,
    };
  }

  cancelTicketRes(res) {
    const header = res.header;
    const body = res.body;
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
      body: {
        header: header,
      },
    };
  }

  reopenTicketReq(req: any) {
    return {
      caseNumber: req.caseNumber,
      ReopenReason: req.reopenReason,
    };
  }

  reopenTicketRes(res) {
    const header = res.header;
    const body = res.body;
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
      body: {
        header: header,
      },
    };
  }

  getCaseListRes(
    res: APIResponseStructureType
  ): {body: GetCaseListResType | null} & APIResponseType {
    const header = res.header;
    const body = res.body;
    const validate = this.validate(header);
    //console.tron.log('res', res);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        totalCount: body?.TotalCount || 0,
        count: body?.Count || 0,
        caseRecords: body?.CasesRecords || [],
      },
    };
  }
  retrieveCaseReq(req: RetreiveCaseRequestType) {
    return {
      caseNumber: req.caseNumber,
    };
  }
  retrieveCaseRes(
    res: APIResponseStructureType
  ): {body: RetrieveCaseResType | null} & APIResponseType {
    const header = res.header;
    const body = res.body;
    const validate = this.validate(header);
    //console.tron.log('res', res);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      withError: false,
      body: {
        header: header,
        body: {
          caseRecords: body?.CasesRecords || [],
        },
      },
    };
  }
}
export default HelpAndSupportMapping;
