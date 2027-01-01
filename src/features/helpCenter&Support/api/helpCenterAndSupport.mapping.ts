import type {
  getCategoryReqType,
  getCategoryResType,
  getFAQbyCategoriesResType,
  getSearchResType,
  getLovCitiesReqType,
  getLovCitiesResType,
  getLovCarBrandReqType,
  getLovCarBrandResType,
  getLovCarColorReqType,
  getLovCarColorResType,
  getLovCarTypeReqType,
  getLovCarTypeResType,
  CreateCaseRequestType,
  CreateCaseResType,
  GetCaseListResType,
  RetreiveCaseRequestType,
  RetrieveCaseResType,
  AttributeType,
  GetCaseListResBodyType,
  HeaderType,
  StatusType,
  UserTicket,
} from './helpCenterAndSupport.types';
import type {APIResponseType} from 'src/util/types';
import i18n from 'src/i18next/i18n';
import {APIResponseStructureType} from 'urpay/types';

// Help And Support Mapping
export class HelpAndSupportMapping {
  validate: (res: any) => any;

  constructor(validateFun: (res: any) => any) {
    this.validate = validateFun;
  }

  // used
  transformRecords(records) {
    if (!Array.isArray(records)) return [];
    return records.map((ticketArr) =>
      ticketArr.reduce((acc, item) => {
        acc[item.key] = item.value;
        return acc;
      }, {})
    );
  }

  createCaseReq(req: CreateCaseRequestType) {
    return {
      classificationCode: req.classificationCode,
      caseDescription: req.caseDescription,
      attributes: req.attributes,
    };
  }

  createCaseRes(res: any): {body: CreateCaseResType | null} & APIResponseType {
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

  // used
  cancelTicketRes(res: any) {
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

  // used
  reopenTicketRes(res: any) {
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
      body: {
        header: header,
      },
    };
  }

  // used
  getCaseListRes(
    res: APIResponseStructureType
  ): GetCaseListResType | APIResponseType {
    const header = res.header;
    const body = res.body as any;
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
        totalCount: body?.TotalCount || 0,
        count: body?.Count || 0,
        caseRecords: this.transformRecords(body?.CasesRecords) || [],
      },
    };
  }

  retrieveCaseReq(req: RetreiveCaseRequestType) {
    return {
      caseNumber: req.caseNumber,
    };
  }

  // used
  retrieveCaseRes(res: any): RetrieveCaseResType | APIResponseType {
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
          caseRecords: this.transformRecords(body?.CasesRecords) || [],
        },
      },
    };
  }

  getMostViewedReq(req: any) {
    return req;
  }
  getMostViewedRes(res: any): APIResponseType & {body: any} {
    return {withError: false, body: res};
  }

  getCategoryReq(req: getCategoryReqType) {
    return req;
  }
  getCategoryRes(res: any): APIResponseType & {body: getCategoryResType} {
    return {withError: false, body: res};
  }

  getFAQbyCategoriesReq(req: any) {
    return req;
  }
  getFAQbyCategoriesRes(
    res: any
  ): APIResponseType & {body: getFAQbyCategoriesResType} {
    return {withError: false, body: res};
  }

  getSearchReq(req: any) {
    return req;
  }
  getSearchRes(res: any): APIResponseType & {body: getSearchResType} {
    return {withError: false, body: res};
  }

  getCitiesReq(req: getLovCitiesReqType) {
    return {};
  }
  getCitiesRes(res: any): APIResponseType & {body: getLovCitiesResType} {
    const cities: any = [];
    if (res['005']) {
      res['005'].forEach((city: any) => {
        cities.push({label: city.label, value: city.label});
      });
    }
    return {withError: false, body: cities};
  }

  getOffersCityRes(res: any): APIResponseType & {body: getLovCitiesResType} {
    const cities: any = [];
    if (res['005']) {
      res['005'].forEach((city: any) => {
        cities.push({label: city.label, value: city.value});
      });
    }
    return {withError: false, body: cities};
  }

  getCarBrandReq(req: getLovCarBrandReqType) {
    return {};
  }
  getCarBrandRes(res: any): APIResponseType & {body: getLovCarBrandResType} {
    const carBrands: any = [];
    res.forEach((brand: any) => {
      carBrands.push({
        label: i18n.language === 'ar' ? brand.name_ar : brand.name_en,
        value: brand.id + '+' + brand.name_ar + '+' + brand.name_en,
      });
    });
    return {withError: false, body: carBrands};
  }

  getCarTypeReq(req: getLovCarTypeReqType) {
    return {};
  }
  getCarTypeRes(res: any): APIResponseType & {body: getLovCarTypeResType} {
    const carTypes: any = [];
    res.forEach((type: any) => {
      carTypes.push({
        label: i18n.language === 'ar' ? type.name_ar : type.name_en,
        value: type.id + '+' + type.name_ar + '+' + type.name_en,
      });
    });
    return {withError: false, body: carTypes};
  }

  getCarColorReq(req: getLovCarColorReqType) {
    return {};
  }
  getCarColorRes(res: any): APIResponseType & {body: getLovCarColorResType} {
    const carColors: any = [];
    res.forEach((color: any) => {
      carColors.push({
        label: i18n.language === 'ar' ? color.name_ar : color.name_en,
        value: color.id + '+' + color.name_ar + '+' + color.name_en,
      });
    });
    return {withError: false, body: carColors};
  }

  mapTicketToTransactionData(ticketDetails: any) {
    if (!ticketDetails) return null;

    if (!ticketDetails.TransactionReference) return null;

    return {
      transactionReferenceId: ticketDetails.TransactionReference,
      transactionRequestType: 'TICKET_TRANSACTION',
      amount: {
        value: ticketDetails.TransactionAmount || 0,
        currency: 'SAR',
      },
      originalAmount: {
        value: ticketDetails.TransactionAmount || 0,
        currency: 'SAR',
      },
      transactionType: 'DEBIT',
      transactionDateAndTime: ticketDetails.Date || new Date().toISOString(),
      counterpartPartyNameAr: ticketDetails.BenificiaryName || 'N/A',
      counterpartPartyNameEn: ticketDetails.BenificiaryName || 'N/A',
      feeAmount: {
        value: 0,
        currency: 'SAR',
      },
      vatAmount: {
        value: 0,
        currency: 'SAR',
      },
      status: 'Executed',
    };
  }

  mapTicketToCardData(ticketDetails: any) {
    if (!ticketDetails?.CardDetails) return null;

    return {
      cardDetails: {
        MaskedPan: ticketDetails.CardDetails.maskedPan || '****',
        expiryDate: ticketDetails.CardDetails.expiryDate || 'N/A',
        cardStatus: ticketDetails.CardDetails.cardStatus || '00',
        userData: ticketDetails.CardDetails.userData || '4',
      },
      cardProduct: {
        productCode: ticketDetails.CardDetails.productCode || '0001',
      },
    };
  }

  mapTicketToClosureNotes(ticketDetails: any) {
    if (!ticketDetails) return null;

    const initialNote = ticketDetails.InitialClosureNote;
    const finalNote = ticketDetails.FinalClosureNote;

    if (!initialNote && !finalNote) return null;

    return {
      initialClosureNote: initialNote || null,
      initialClosureDate: ticketDetails.InitialClosureDate || null,
      finalClosureNote: finalNote || null,
      finalClosureDate: ticketDetails.FinalClosureDate || null,
    };
  }

  getTicketDateText(status: string, t: (key: string) => string) {
    if (status === 'Cancelled') {
      return 'Cancelled';
    } else if (status === 'Resolved') {
      return 'Resolved';
    } else if (status === 'Created' || status === 'Processing') {
      return t('Help.MyTickets.Label');
    } else {
      return t('Help.MyTickets.Label2');
    }
  }
}
