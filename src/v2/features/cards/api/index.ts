// @flow
import { CardUtils } from '../util';
import { getUserWallets } from 'src/redux/redux.selectors';
import { CallAPITypes, ReactQueryOptionsTypes } from 'src/types';
import { Util } from 'src/util';
import type { APIConstantsInterface } from 'src/api/_constants.types';
import type { APIHeaderType, APIResponseType } from 'src/types/utils';

import CardsMapping from './cards.mapping';
import { RootReducer } from '../../../../../App';
import type {
  AddCardAccountCurrencyReqType,
  CardActivationReqType,
  CardAuthParamUpdateReqType,
  CardCancelReqType,
  CardClaimManageReqType,
  CardClaimsInquiryReqType,
  CardExchangeCurrencyReqType,
  CardIssuanceReqType,
  CardIssuanceValidateReqType,
  CardIssuanceValidateResType,
  CardManageReqType,
  CardPendingAuthReqType,
  CardPinManageReqType,
  CardsInterface,
  CreditCardStatusUpdateInquiryReqType,
  ExecuteCardLoadReqType,
  ExecuteCardUnLoadReqType,
  ExecuteCardProvisioningConsentReq,
  ForexRateReqType,
  GetCardAllowedCurrencyReqType,
  GetCardAllowedCurrencyResType,
  getCardEligibilityReqType,
  GetCardEmbossingInfoReqType,
  GetCardFeeReqType,
  GetCardsDetailsReqType,
  GetCardsListInquiryReqType,
  GetWalletPayloadReqType,
  GetWalletPayloadResType,
  GetCardProvisioningStatusResType,
  getUCardTransactionReqType,
  GetVCOFSubscriptionsReqType,
  GetVCOFSubscriptionsResType,
  GetVisaOffersRefReqType,
  GetVisaOffersReqType,
  GetVisaOffersResType,
  PhysicalCardPrintExecuteReqType,
  PhysicalCardPrintValidateReqType,
  UpdateVCOFSubscriptionReqType,
  UpdateVCOFSubscriptionResType,
  ValidateCardLoadReqType,
  ValidateCardUnLoadReqType,
  ValidateCardProvisioningStatusReq,
  GetCardDisputeReasonsReq,
  ValidateCardProvisioningStatusRes,
  GetCardsDetailsResType,
  LinkingValidateResType,
  LinkingInitiateResType,
  AuthorizeNFCReqType,
  AuthorizeNFCResType,
  LinkingInitiateReqType,
  LinkingValidateReqType,
  CardShipmentTrackingStatusInquiryPathParams,
  GetDeliveryRequestDetailsBodyDTO,
} from './cards.types';

class CardsApi extends CardsMapping implements CardsInterface {
  CallAPI: CallAPITypes;
  CONSTANTS: APIConstantsInterface;

  constructor(
    validationFunction: any,
    callAPI: CallAPITypes,
    Constants: APIConstantsInterface
  ) {
    super(validationFunction);
    this.CallAPI = callAPI;
    this.CONSTANTS = Constants;
  }

  async getCardsDetails(
    req: GetCardsDetailsReqType
  ): Promise<
    { body: Partial<GetCardsDetailsResType> | null } & APIResponseType
  > {
    const FUNCTION_URL = `v1/cards/${req.cardId}`;
    const requestData = this.getCardsDetailsReq(req);
    const msgRqHdr = {} as APIHeaderType;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );

      return Promise.resolve(this.getCardsDetailsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCardsListInquiry(req: GetCardsListInquiryReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/list';
    const requestData = this.getCardsListInquiryReq(req);
    const msgRqHdr = {} as APIHeaderType;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      const result = this.getCardsListInquiryRes(response);
      const cards = result?.body?.cardDetailsList || [];
      Util.Extension.SaveCards(cards);
      CardUtils.Functions?.PrefetchImages(
        ['cardUrl'],
        cards.map((card) => card?.cardProduct?.productCode)
      );
      return Promise.resolve(result);
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCardFee(req: GetCardFeeReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/fees';

    const requestData = this.getCardFeeReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.getCardFeeRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCardsEmbossingInfo(req: GetCardEmbossingInfoReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/embossing-information';

    const requestData = this.getCardsEmbossingInfosReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        true,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.getCardsEmbossingInfosRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardManage(req: CardManageReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/manage';

    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        req,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.cardManageRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardCancel(req: CardCancelReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/card-cancel';

    const requestData = this.cardCancelReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.cardCancelRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardClaimManage(req: CardClaimManageReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/claim/manage';

    const requestData = this.cardClaimManageReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.cardClaimManageRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCardDisputeReasons(req: GetCardDisputeReasonsReq): Promise<any> {
    const FUNCTION_URL = 'v1/consumers/card/dispute-reasons';
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {} as APIHeaderType,
        req,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardClaimsInquiry(req: CardClaimsInquiryReqType): Promise<any> {
    const FUNCTION_URL = `v1/cards/${req.cardId}/claims`;

    const requestData = this.cardClaimsInquiryReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.cardClaimsInquiryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardPinManage(req: CardPinManageReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/pin/manage';

    const requestData = this.cardPinManageReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.cardPinManageRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async CardAuthParamUpdate(req: CardAuthParamUpdateReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/authparam/update';
    const requestData = this.CardAuthParamUpdateReq(req);
    const msgRqHdr = {} as APIHeaderType;
    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.CardAuthParamUpdateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardIssuance(req: CardIssuanceReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/issue-card';

    const requestData = this.cardIssuanceReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.cardIssuanceRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardIssuanceInitiate(req: CardIssuanceReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/issuance/initiate';
    const requestData = this.cardIssuanceReq(req);
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        {} as APIHeaderType,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardIssuanceValidate(
    req: CardIssuanceValidateReqType
  ): Promise<{ body: CardIssuanceValidateResType } & APIResponseType> {
    //alert('cardIssuanceValidate');
    const FUNCTION_URL = 'v2/cards/issuance/validate';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        req,
        {} as APIHeaderType,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async creditCardStatusUpdateInquiry(
    req: CreditCardStatusUpdateInquiryReqType
  ): Promise<any> {
    const FUNCTION_URL = 'v1/cards/update-status';

    const requestData = this.creditCardStatusUpdateInquiryReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'put',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.creditCardStatusUpdateInquiryRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async forexRate(req: ForexRateReqType): Promise<any> {
    const FUNCTION_URL = 'v1/forex/rates';

    const requestData = this.forexRateReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.forexRateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateCardLoad(req: ValidateCardLoadReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/load/validate';

    const requestData = this.validateCardLoadReq(req);
    const msgRqHdr = {} as APIHeaderType;
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.validateCardLoadRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeCardLoad(req: ExecuteCardLoadReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/load/execute';

    const requestData = this.executeCardLoadReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.executeCardLoadRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateCardUnLoad(req: ValidateCardUnLoadReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/unload/validate';

    const requestData = this.validateCardUnLoadReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.validateCardUnLoadRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeCardUnLoad(req: ExecuteCardUnLoadReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/unload/execute';
    const requestData = this.executeCardUnLoadReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.executeCardUnLoadRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardExchangeCurrency(req: CardExchangeCurrencyReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/currency-exchange';

    const requestData = this.cardExchangeCurrencyReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.cardExchangeCurrencyRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async addCardAccountCurrency(
    req: AddCardAccountCurrencyReqType
  ): Promise<any> {
    const FUNCTION_URL = 'v1/cards/accounts/currencies';

    const requestData = this.addCardAccountCurrencyReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.addCardAccountCurrencyRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCardAllowedCurrency(req: GetCardAllowedCurrencyReqType): Promise<
    {
      body: GetCardAllowedCurrencyResType | null;
    } & APIResponseType
  > {
    const FUNCTION_URL = 'v1/cards/accounts/currencies';

    const requestData = this.getCardAllowedCurrencyReqType(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.getCardAllowedCurrencyResType(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCardPendingAuth(req: CardPendingAuthReqType): Promise<any> {
    const FUNCTION_URL = `v1/consumers/cards/${req.vpan}/transactions/pending`;

    const requestData = this.cardPendingAuthReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.cardPendingAuthRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardActivationInitiate(req: CardActivationReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/activation/initiate';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        req,
        {} as APIHeaderType,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCardEligibility(): Promise<any> {
    const FUNCTION_URL = 'v2/cards/consumer/card-eligibility';
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.SADAD,
        },
        {},
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.getCardEligibilityRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getUCardTransaction(req: getUCardTransactionReqType): Promise<any> {
    const FUNCTION_URL = `v1/partner/${req?.InstitutionName}/cards/${req?.cardId}/transactions`;
    const requestData = this.getUCardTransactionReq(req);
    const msgRqHdr = {} as APIHeaderType;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.getUCardTransactionRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getVisaOffers(
    req: GetVisaOffersReqType
  ): Promise<{ body: GetVisaOffersResType } & APIResponseType> {
    const FUNCTION_URL = 'v1/cards/visa/offers';
    const requestData = this.getVisaOffersReq(req);
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        {} as APIHeaderType,
        requestData,
        {},
        true,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.getVisaOffersRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getVisaOffersRefs(req: GetVisaOffersRefReqType): Promise<any> {
    const FUNCTION_URL = 'v1/cards/visa/data';
    const requestData = this.getVisaOffersRefsReq(req);
    const msgRqHdr = {} as APIHeaderType;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        {},
        msgRqHdr,
        requestData,
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.getVisaOffersRefsRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async physicalCardPrintValidate(
    req: PhysicalCardPrintValidateReqType
  ): Promise<any> {
    const FUNCTION_URL = 'v1/cards/print/validate';
    const requestData = this.physicalCardPrintValidateReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.physicalCardPrintValidateRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async physicalCardPrintExecute(
    req: PhysicalCardPrintExecuteReqType
  ): Promise<any> {
    const FUNCTION_URL = 'v1/cards/print/execute';
    const requestData = this.physicalCardPrintExecuteReq(req);
    const msgRqHdr = {} as APIHeaderType;

    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        requestData,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.physicalCardPrintExecuteRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async validateCardProvisioningStatus(
    req: ValidateCardProvisioningStatusReq
  ): Promise<{ body: ValidateCardProvisioningStatusRes } & APIResponseType> {
    const FUNCTION_URL = 'v1/card-provisioning/consents/validate';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        {} as APIHeaderType,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async executeCardProvisioningConsent(
    req: ExecuteCardProvisioningConsentReq
  ): Promise<any> {
    const FUNCTION_URL = 'v1/card-provisioning/consents/execute';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.WALLET,
        },
        req,
        {} as APIHeaderType,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getCardProvisioningStatus(): Promise<
    { body: GetCardProvisioningStatusResType } & APIResponseType
  > {
    const userWallets = getUserWallets(RootReducer.getState());
    const FUNCTION_URL = `v1/cards/wallets/${userWallets?.[0].id}/provisioning/requests`;
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        { status: 'PENDING_APPROVAL' },
        {} as APIHeaderType,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getVCOFSubscriptions(req: GetVCOFSubscriptionsReqType): Promise<
    {
      body: GetVCOFSubscriptionsResType;
    } & APIResponseType
  > {
    const FUNCTION_URL = `v1/cards/visa/${req.vPan}/merchant/subscriptions/inquiry`;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {},
        {} as APIHeaderType,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async resumeVCOFSubscription(req: UpdateVCOFSubscriptionReqType): Promise<
    {
      body: UpdateVCOFSubscriptionResType;
    } & APIResponseType
  > {
    const FUNCTION_URL =
      'v1/cards/visa/card-stop-instructions/subscriptions/resume';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        req,
        {} as APIHeaderType,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async stopVCOFSubscription(req: UpdateVCOFSubscriptionReqType): Promise<
    {
      body: UpdateVCOFSubscriptionResType;
    } & APIResponseType
  > {
    const FUNCTION_URL =
      'v1/cards/visa/card-stop-instructions/subscriptions/stop';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        req,
        {} as APIHeaderType,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async getWalletPayload(
    req: GetWalletPayloadReqType,
    wallet: 'GoogleWallet' | 'SamsungWallet'
  ): Promise<{ body: GetWalletPayloadResType } & APIResponseType> {
    const type = {
      GoogleWallet: 'google-wallet',
      SamsungWallet: 'samsung-pay',
    }[wallet];
    const msgRqHdr = {} as APIHeaderType;
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: `v1/cards/${type}/encrypt`,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        req,
        msgRqHdr,
        {},
        {},
        false,
        {} as ReactQueryOptionsTypes
      );

      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async authorizeNFC(req: AuthorizeNFCReqType): Promise<
    {
      body: AuthorizeNFCResType;
    } & APIResponseType
  > {
    const FUNCTION_URL = 'v1/cards/nfc-activation/authorize';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        req
      );
      return Promise.resolve(this.authorizeNFCRes(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async linkingValidate(req: LinkingValidateReqType): Promise<
    {
      body: LinkingValidateResType;
    } & APIResponseType
  > {
    const FUNCTION_URL = 'v1/cards/linking/validate';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        req
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async linkingInitiate(req: LinkingInitiateReqType): Promise<
    {
      body: LinkingInitiateResType;
      header: any;
    } & APIResponseType
  > {
    const FUNCTION_URL = 'v1/cards/linking/initiate';
    try {
      const response = await this.CallAPI(
        'post',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        req
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }

  async cardShipmentTrackingStatusInquiry(
    req: CardShipmentTrackingStatusInquiryPathParams
  ): Promise<
    {
      body: GetDeliveryRequestDetailsBodyDTO;
    } & APIResponseType
  > {
    const FUNCTION_URL = `v1/cards/${req.referenceId}/shipment-status/inquiry`;
    try {
      const response = await this.CallAPI(
        'get',
        {
          url: FUNCTION_URL,
          type: this.CONSTANTS.API_URL_TYPES.TOP_UP,
        },
        {}
      );
      return Promise.resolve(this.apiResponseHandler(response));
    } catch (e) {
      return Promise.reject(e);
    }
  }
}

export default CardsApi;
