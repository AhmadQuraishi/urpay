import type {APIResponseStructureType, APIResponseType} from 'src/util/types';
import type {
  ExecuteMusanedSalaryResType,
  GetMusanedLaborersInformationReqType,
  GetMusanedLaborersInformationResType,
  GetMusanedPreviousSalaryResType,
  MusanedDelegationWriteRqType,
  ValidateMusandSalaryResType,
} from './musand.types';

class MusandMapping {
  validate: (res: APIResponseStructureType) => *;

  constructor(validateFun: any) {
    this.validate = validateFun;
  }

  getMusanedLaborersInformationReq(req: GetMusanedLaborersInformationReqType) {
    return {
      DateOfBirth: req.dateOfBirth,
      iqamaExpiryDate: req.iqamaExpiryDate,
    };
  }

  getMusanedLaborersInformationRes(
    res: any,
  ): {body: GetMusanedLaborersInformationResType | null} & APIResponseType {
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

    return {
      sponsorInfo: {
        sponsorId: body?.SponsorInfo?.sponsorId,
        sponsorName: body?.SponsorInfo?.sponsorName,
        sponsorNationality: body?.SponsorInfo?.sponsorNationality,
        sponsorDateOfBirth: body?.SponsorInfo?.sponsorDateOfBirth,
      },
      laborInfoList: body?.LaborInfoList?.map((element) => ({
        laborName: element?.LaborName,
        laborID: element?.LaborID,
        laborBorder: element?.LaborBorder,
        laborNationality: element?.LaborNationality,
        contractNo: element?.contractNo,
        payrollAmt: element?.PayrollAmt,
        amountOutstanding: element?.amountOutstanding,
        occupationName: element?.OccupationName,
        laborStatus: element?.LaborStatus,
        laborSalarySource: element?.LaborSalarySource,
        laborIqamaExpiryDate: element?.LaborIqamaExpiryDate,
        LaborIqamaIssueDate: element?.LaborIqamaIssueDate,
        urpayUserFlag: element?.urpayUserFlag,
        image: element?.image,
        mobile: element?.mobile,
        laborNationalityEn: element?.LaborNationalityEn,
        lastPaidSalaryDate: element?.LastPaidSalaryDate,
        occupationNameEn: element?.OccupationNameEn,
        laborStatusEn: element?.LaborStatusEn,
      })),
    };
  }

  getMusanedPreviousSalaryRes(
    res: any,
  ): {body: GetMusanedPreviousSalaryResType | null} & APIResponseType {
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


  getMusanedTransactionDetailsRes(res: any) {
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
    return {
      body: body.notification,
      withError: false,
    };
  }

  validateMusanedSalaryRes(
    res: any,
  ): {body: ValidateMusandSalaryResType | null} & APIResponseType {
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

  executeMusanedSalaryRes(
    res: any,
  ): {body: ExecuteMusanedSalaryResType | null} & APIResponseType {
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
    return {
      referenceNumber: body.referenceNumber,
      transactionReferenceId: body.transactionReferenceId,
      totalSalaryAmount: body.totalSalaryAmount,
      totalTransactionAmount: body.totalTransactionAmount,
      fees: body?.fees?.map((item) => ({
        category: item?.category,
        feeAmount: {
          currency: item?.currency,
          value: item?.value,
        },
        isVisible: item?.isVisible,
        mode: item?.mode,
        type: item?.type,
        vatAmount: {
          currency: item?.currency,
          value: item?.value,
        },
        percentage: item?.percentage,
      })),
    };
  }

  getMusanedTransactionPDFRes(
    res: any,
  ): {body: any | null} & APIResponseType {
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
    return {
      withError: false,
      errorCode: validate,
      body: body,
    };
  }

  getScheduleValidateRes(res) {
    const body = res.body;
    const header = res.header;
    const httpHeader = res.http_header;

    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return {
      body: body,
      signature: httpHeader?.moneygramSignature,
    };

  }

  getGenericResponse(
    res,
  ) {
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

  /** Maps app/screen shape → POST validate & POST create JSON body */
  musanedDelegationWriteReq(req: MusanedDelegationWriteRqType) {
    return {
      delegatedMobileNumber: req.delegatedMobileNumber,
      delegatedLaborersPOIDetails: req.delegatedLaborersPOIDetails,
      description: req.description,
      startMonth: req.startMonth,
      endMonth: req.endMonth,
    };
  }

  /** POST validate — success may be header-only */
  validateMusanedDelegationRequestRes(res: any) {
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
    return body ?? {};
  }

  /** POST create — returns new request id + status */
  createMusanedDelegationRequestRes(res: any) {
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
    return {
      delegationRequestId: body?.delegationRequestId,
      status: body?.status,
    };
  }

  /** DELETE delete & PUT update — empty body on success */
  musanedDelegationMutationRes(res: any) {
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    return res.body ?? {};
  }

  /** GET delegationRequests */
  getMusanedDelegatedRequestListRes(res: any) {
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
    const delegationRequestsCount = body?.delegationRequestsCount;
    const delegationRequests = body?.delegationRequests ?? [];

    // Keep backward-compatible top-level fields while also returning the
    // swagger-shaped response (`header`, `body`).
    return {
      header,
      body: {
        delegationRequestsCount,
        delegationRequests,
      },
      delegationRequestsCount,
      count: delegationRequestsCount,
      delegationRequests,
    };
  }

  /** GET delegationRequest/{id} */
  getMusanedDelegatedRequestDetailsRes(res: any) {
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
    return {
      header,
      delegationRequest: body?.delegationRequest ?? undefined,
    };
  }

  /** GET delegatedLaborers — body: `{ count, delegatedLaborers[] }` (swagger); legacy: `delegationRequests`. */
  getMusanedDelegatedLaborerListRes(res: any) {
    const body = res.body ?? {};
    const header = res.header;
    const validate = this.validate(header);
    if (validate !== null) {
      return {
        withError: true,
        errorCode: validate,
        body: null,
      };
    }
    const delegatedLaborers = body.delegatedLaborers ?? [];
    const count =
      body.count ?? body.totalDelegatedLaborersCount ?? delegatedLaborers.length;
    const delegationRequestsLegacy = body.delegationRequests ?? [];

    return {
      header,
      body: {
        count,
        delegatedLaborers,
      },
      count,
      delegatedLaborers,
      totalDelegatedLaborersCount: count,
      delegationRequests: delegationRequestsLegacy,
    };
  }
}

export default MusandMapping;
