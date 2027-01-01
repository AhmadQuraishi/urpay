import type {CreateCaseRequestType} from './helpAndSupport.types';
import HelpAndSupportMapping from './helpAndSupport.mapping';
import { RetrieveTicketList } from './helpAndSupport.types';

class HelpAndSupport extends HelpAndSupportMapping {
  CallAPI: any;
  CONSTANTS: APIConstantsInterface;

  constructor(validationFunction: any, callAPI: any, Constants): any {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async createCase(req: CreateCaseRequestType): any {
    const FUNCTION_URL = 'v1/ticket/create';
    const requestData = this.createCaseReq(req);
    const msgRqHdr: APIHeaderType = {};

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HELP_AND_SUPPORT, // Assuming API_URL_TYPES exists and CONSUMER is a type. Adjust if needed.
        },
        requestData,
        msgRqHdr,
      );
      return Promise.resolve(this.createCaseRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getTicketList(req: RetrieveTicketList): any {
    const FUNCTION_URL = `v1/ticket/retrieve?statusCategory=${req.statusCategory}&offset=${req.offset}&limit=${req.limit}`;
    //const requestData = this.getTicketList();
    const msgRqHdr: APIHeaderType = {};
    //console.tron.log(FUNCTION_URL);
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HELP_AND_SUPPORT, // Assuming API_URL_TYPES exists and CONSUMER is a type. Adjust if needed.
        },
        null,
        msgRqHdr,
      );
      //console.tron.log('response', {response});
      return Promise.resolve(this.getCaseListRes(response));
    } catch (e) {
      //console.tron.log('e', {e});
      return Promise.reject(e);
    }
  }

  async getTicketDetails(req: RetreiveCaseRequestType): any {
    const FUNCTION_URL = `v1/ticket/retrieve-details?caseNumber=${req}`;
    //const requestData = this.retrieveCaseReq();
    const msgRqHdr: APIHeaderType = {};
    //console.tron.log(FUNCTION_URL);
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HELP_AND_SUPPORT, // Assuming API_URL_TYPES exists and CONSUMER is a type. Adjust if needed.
        },
        null,
        msgRqHdr,
      );
      //console.tron.log('response', {response});
      return Promise.resolve(this.retrieveCaseRes(response));
    } catch (e) {
      // console.tron.log('e', {e});
      return Promise.reject(e);
    }
  }
  async cancelTicket(req) {
    const FUNCTION_URL = `v1/ticket/cancel`;
    // const requestData = this.cancelTicketReq(req);
    const msgRqHdr: APIHeaderType = {};
    //console.tron.log('requestData', req);
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HELP_AND_SUPPORT, // Assuming API_URL_TYPES exists and CONSUMER is a type. Adjust if needed.
        },
        {
          caseNumber: req,
        },
        msgRqHdr,
      );
      //console.tron.log('response', {response});
      return Promise.resolve(this.cancelTicketRes(response));
    } catch (e) {
      // console.tron.log('e', {e});
      return Promise.reject(e);
    }
  }
  async reopenTicket(req) {
    const FUNCTION_URL = `v1/ticket/reopen`;
    //const requestData = this.reopenTicketReq(req);
    const msgRqHdr: APIHeaderType = {};
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.HELP_AND_SUPPORT, // Assuming API_URL_TYPES exists and CONSUMER is a type. Adjust if needed.
        },
        {
          caseNumber: req.caseNumber,
          ReopenReason: req.description,
        },
        msgRqHdr,
      );
      return Promise.resolve(this.reopenTicketRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default HelpAndSupport;
