/**
 * MoneyGram Adapter
 *
 * Business logic layer for MoneyGram transfers.
 * Handles transformations, validations, and business rules.
 * Delegates API calls to MoneyGramService.
 */

import _ from 'lodash';
import { TermsAndConditions } from 'src/v2/constants/termsAndConditions';
import {
  IEstimatePriceParams,
  IPriceEstimateResult,
  IValidateTransferParams,
  IValidationResult,
  IExecuteTransferParams,
  IExecutionResult,
  IAMLResult,
  IBeneficiaryDetails,
  ITransactionDetails,
  ITransactionResultData,
  IOTPMappingResult,
  IMoneyGramValidateResponse,
  IPromoCodeData,
  IMoneyGramAgentIdResponse,
  IMoneyGramReceiveAgentIdParams,
} from '../types';
// buildFormFieldsFromAPI no longer needed - using convertToFormConfig instead
import { Util } from 'urpay/utils';
import { MTOBaseAdapter } from './base/MTOBaseAdapter';
import { MTO } from '../types';
import {
  TransferOption,
  getTransferOptionConstant,
  Currency,
  getCurrencyConstant,
  DeliveryOption,
  getDeliveryOptionConstant,
  getMoneyGramTransactionRequestType,
  OTPPurpose,
  getOTPPurposeConstant,
} from '../constants';
import { IMTOService } from '../services/mto';
import { IAMLCheckParams } from '../services/mto/base/MTOBaseService';
import type {IConfirmationAmounts} from './base/IMTOAdapter';

import { findLabelValue } from '../utils/displayLabel';
import { getPurposeOfTransferFromFirestore } from '../firestore';
// convertToFormConfig no longer needed - FormConfig is stored directly in Firestore

/**
 * MoneyGram Adapter
 *
 * Contains all MoneyGram business logic.
 * Uses MoneyGramService for API calls.
 */
export class MoneyGramAdapter extends MTOBaseAdapter {
  constructor(service: IMTOService) {
    super(service);
  }

  mapConfirmationAmounts(
    response: Record<string, any>
  ): IConfirmationAmounts {
    const feeInfo = response.feeInfo;
    const sendAmounts = feeInfo?.sendAmounts;
    const receiveAmounts = feeInfo?.receiveAmounts;

    return {
      transferAmount:
        sendAmounts?.sendAmount ?? response.sendAmount ?? response.sendAmt,
      fees:
        sendAmounts?.totalSendFees ??
        response.fee ??
        response.totalFee ??
        response.feeAmt,
      vat: feeInfo?.totalVatAmount ?? response.vat,
      totalAmount:
        sendAmounts?.totalAmountToCollect ??
        response.totalAmount ??
        response.total,
      receiveAmount:
        feeInfo?.validReceiveAmount ??
        receiveAmounts?.totalReceiveAmount ??
        response.amountToReceive ??
        response.txnAmt,
      receiveCurrency:
        feeInfo?.validReceiveCurrency ??
        receiveAmounts?.payoutCurrency ??
        response.txnCurrency,
      exchangeRate:
        feeInfo?.estimatedReceiveAmount !== undefined
          ? feeInfo.estimatedExchangeRate
          : feeInfo?.exchangeRateApplied,
    };
  }

  /**
   * Check if this MTO supports promo codes
   * MoneyGram supports promo codes
   */
  supportsPromoCode(): boolean {
    return true;
  }

  /**
   * All known key variants for MoneyGram.
   * Used for identification and extracting MTO data from objects.
   */
  getMTOKeys(): string[] {
    return [
      getTransferOptionConstant(TransferOption.MONEYGRAM),
      'moneyGram',
      'MoneyGram',
      'moneygram',
      'MONEYGRAM',
    ];
  }

  /**
   * Get the MTO enum value for MoneyGram
   */
  getMTOEnum(): MTO {
    return MTO.MoneyGram;
  }

  /**
   * Get the normalized ID string constant for MoneyGram
   */
  getNormalizedId(): string {
    return getTransferOptionConstant(TransferOption.MONEYGRAM);
  }

  /**
   * Get purpose-of-transfer options for MoneyGram
   */
  async getPurposeOfTransferOptions(
    country?: string,
    currency?: string,
    deliveryOption?: string
  ): Promise<Array<{ value: string; labelKey: string }>> {
    return getPurposeOfTransferFromFirestore(this.getNormalizedId(), country || '');
  }

  /**
   * Get bank name from beneficiary details
   * MoneyGram is responsible for extracting its own bank name
   */
  getBankName(beneficiaryDetails: IBeneficiaryDetails): string | undefined {
    const dynamicFields = (
      beneficiaryDetails.moneyGram as {
        dynamicFields?: Array<Record<string, string>>;
      }
    )?.dynamicFields;
    const bankNameField = dynamicFields?.find(
      (f) => Object.keys(f)[0] === 'BANKNAME'
    );
    return bankNameField?.['BANKNAME'];
  }

  /**
   * Get account number from beneficiary details
   * MoneyGram is responsible for extracting its own account number
   */
  getAccountNumber(
    beneficiaryDetails: IBeneficiaryDetails
  ): string | undefined {
    return (beneficiaryDetails.moneyGram as { iban?: string })?.iban;
  }

  /**
   * Get icon path for MoneyGram (UI layer)
   */
  getIconPath(): string {
    return 'MoneyGram';
  }

  /**
   * Get translation key for MoneyGram name (UI layer)
   */
  getMTOName(): string {
    return 'MoneyGram.MTOs';
  }

  /**
   * Get terms and conditions URL for MoneyGram (UI layer)
   */
  getTermsUrl(): string {
    return TermsAndConditions.GeneralTermsUrl;
    // return TermsAndConditions.MoneyGramTermsUrl;
  }

  // ============================================
  // PRICE ESTIMATION
  // ============================================

  /**
   * Estimate price for MoneyGram transfer
   * Business logic: Transform params, call service, transform response
   */
  async estimatePrice(
    params: Omit<IEstimatePriceParams, 'mto'>
  ): Promise<IPriceEstimateResult> {
    // Transform business params to API params
    const apiParams = {
      receiveCountry: params.receiveCountry,
      deliveryOption: params.deliveryOption,
      receiveCurrency: params.receiveCurrency,
      sendAmount: params.sendAmount,
      receiveAmount: params.receiveAmount,
      promoCode: params.promoCode || '',
    };

    // Call service (API layer)
    const apiResponse = await this.service.estimatePrice(apiParams);

    // Transform API response to business result
    // Use fallback to standard properties if extended properties are not available
    return {
      sendAmount: apiResponse?.sendAmounts?.sendAmount ?? 0,
      sendAmountIncludeFeesAndVat:
        apiResponse?.sendAmounts?.totalAmountToCollect ?? 0,
      receiveAmount: apiResponse?.receiveAmounts?.totalReceiveAmount ?? 0,
      receiveAmountIncludeFeesAndVat:
        apiResponse?.receiveAmounts?.totalReceiveAmountIncludeFees ?? 0,
      exchangeRate: String(
        apiResponse?.validExchangeRate ?? apiResponse?.exchangeRate ?? ''
      ),
      fee: apiResponse?.sendAmounts?.totalSendFees ?? apiResponse?.fee ?? 0,
      vat: apiResponse?.vat ?? 0,
      deliveryOption: params.deliveryOption || '',
      foreignCurrency:
        (apiResponse?.receiveAmounts?.payoutCurrency as string | undefined) ??
        apiResponse?.foreignCurrency,
    };
  }

  // ============================================
  // TRANSFER VALIDATION
  // ============================================

  /**
   * Validate MoneyGram transfer
   * Business logic: AML checks, business rules, coordinate with service
   */
  async validate(
    params: Omit<IValidateTransferParams, 'mto'>,
    amlResult: IAMLResult
  ): Promise<IValidationResult> {
    console.log("🚀 ~ MoneyGramAdapter ~ validate ~ params:", params)
    // Business rule: Check AML result first
    const amlError = this.checkAMLResult(amlResult);
    if (amlError) {
      return amlError;
    }

    // Set AML security token in API headers
    this.setAMLToken(amlResult);

    const includeFeesAndVatOnSender = Boolean(params.includeFeesAndVatOnSender);

    // Transform business params to API params
    const commonFields = this.extractCommonBeneficiaryFields(
      params.beneficiaryDetails
    );

    const sendAmount = params.sendAmount; // WITHOUT fees

    const receiveAmount = includeFeesAndVatOnSender
      ? params.receiveAmount // WITHOUT fees (fees deducted from sender)
      : params.receiveAmountIncludeFeesAndVat; // WITH fees (fees deducted from receiver amount)
    const receiveAgentID =
      String(
        params.beneficiaryDetails?.moneyGram?.agentId ||
        params.receiveAgentID ||
        ''
      ).trim() ||
      (await this.getReceiveAgentId({
        countryIso3Code: commonFields.countryCode,
        currencyIso3Code: commonFields.receiverCurrency,
        deliveryOptionCode: commonFields.deliveryOption,
      }));
    const apiParams = {
      beneficiaryId: commonFields.beneficiaryId,
      sourceWalletNumber: String(params.sourceWalletNumber || ''),
      sourceConsumerId: String(params.sourceConsumerId || ''),
      deliveryOption: commonFields.deliveryOption,
      sendAmount: this.parseAmount(sendAmount ?? 0, 0),
      sendCurrency: getCurrencyConstant(Currency.SAR),
      ...this.buildCodePayload(params.code),
      transactionRequestType: getMoneyGramTransactionRequestType(),
      receiveCountry: commonFields.countryCode,
      receiveCurrency: commonFields.receiverCurrency,
      receiverFirstName: String(params.beneficiaryDetails?.firstName || ''),
      receiverLastName: String(params.beneficiaryDetails?.lastName || ''),
      ...(params.beneficiaryDetails?.receiverPhoneCountryCode
        ? {
          receiverPhoneCountryCode: String(
            params.beneficiaryDetails?.receiverPhoneCountryCode
          ),
        }
        : {}),
      senderOccupation: String(params.senderOccupation || ''),
      accountNumber: String(params.beneficiaryDetails?.moneyGram?.iban || params.accountNumber || '') || undefined,
      receiveAgentID,
      receiverRelationship: String(
        params.beneficiaryDetails?.relationship || ''
      ),
      // Match legacy: Required fields
      purposeOfTransaction: String(params.purposeOfTransfer || ''),
      amlTransactionCheckId: String(amlResult.amlTransactionCheckId || ''),
      sendAmountIncludingFees: !includeFeesAndVatOnSender ? 'Y' : 'N',
      receiveAmount: Number(receiveAmount ?? 0),
      // Match legacy: receiverDynamicFields structure should be {keyValuePair: [...]}
      receiverDynamicFields: {
        keyValuePair: (params.beneficiaryDetails?.moneyGram?.dynamicFields ?? []).map(
          (entry: Record<string, string>) =>
            entry.BANKNAME ? { BANKNAME: entry.BANKNAME.split('-')[0] } : entry
        ),
      },
      ...(amlResult.body?.transactionScreeningRequestBody
        ? {
            transactionScreeningRequestBody:
              amlResult.body.transactionScreeningRequestBody,
          }
        : {}),
      vCashAmount: params.vCashAmount,
    };

    // Call service (API layer)
    const apiResponse = await this.service.validate(apiParams);

    if (apiResponse.withError) {
      return this.handleServiceError(
        apiResponse,
        'MoneyGram validation failed'
      );
    }

    // Set validation token in API headers
    this.setValidationToken(apiResponse.token);

    // Transform API response to business result
    return {
      success: true,
      validateResponse: apiResponse.body,
      xAmlSecurityToken: amlResult.amlSecurityToken,
      amlTransactionCheckId: amlResult.amlTransactionCheckId,
      OTP_Details: apiResponse.body?.OTP_Details,
    };
  }

  // ============================================
  // TRANSFER EXECUTION
  // ============================================

  /**
   * Execute MoneyGram transfer
   * Business logic: Transform params, call service, transform response
   */
  async execute(
    params: Omit<IExecuteTransferParams, 'mto'>
  ): Promise<IExecutionResult> {
    // Extract original body from mapped response if it exists
    // The validateResponse may be mapped (has originalBody) or raw (legacy)
    const rawResponse =
      (params.validateResponse as { originalBody?: Record<string, unknown> })
        ?.originalBody ?? params.validateResponse;

    // Business logic: Extract execute body from validateResponse
    // Support both formats:
    // 1. New format: executeBody nested in moneyGramBodyDetails (from mapOTPDetails)
    // 2. Old format: Flat structure with all fields at top level (legacy)
    let executeBody: Record<string, unknown> | undefined;

    // Check for new format: moneyGramBodyDetails contains executeBody
    const moneyGramBodyDetails = (
      rawResponse as {
        moneyGramBodyDetails?: Record<string, unknown>;
      }
    )?.moneyGramBodyDetails;

    if (moneyGramBodyDetails) {
      // New format: moneyGramBodyDetails IS the executeBody (set in mapOTPDetails)
      executeBody = moneyGramBodyDetails as Record<string, unknown>;
    } else {
      // Check if executeBody exists at top level (new API response structure)
      const topLevelExecuteBody = (
        rawResponse as {
          executeBody?: Record<string, unknown>;
        }
      )?.executeBody;

      if (topLevelExecuteBody) {
        // New API response format: executeBody at top level
        executeBody = topLevelExecuteBody;
      } else {
        // Old format: Use entire response as flat structure (legacy compatibility)
        executeBody = (rawResponse as Record<string, unknown>) || {};
      }
    }

    // Call service (API layer) with execute body (should be flat structure)
    const apiResponse = await this.service.execute(executeBody);

    if (apiResponse.withError) {
      return {
        success: false,
        error: apiResponse.errorCode || 'MoneyGram execution failed',
        errorCode: apiResponse.errorCode,
      };
    }

    // Transform API response to business result
    return {
      success: true,
      resultData: {
        ...(params.resultData || {}),
        transactionReferenceId: apiResponse.transactionReferenceId,
        urpayReference: apiResponse.transactionReferenceId,
        referenceNumber: apiResponse.referenceNumber,
        estimatedDeliveryDate: apiResponse.expectedDateOfDelivery,
        transactionRequestTypeValue: getMoneyGramTransactionRequestType(),
        ...this.mapVCashResult(apiResponse),
      },
    };
  }

  // ============================================
  // BENEFICIARY CORRIDOR (receive agent — getMoneyGramAgentId)
  // ============================================

  /**
   * Receive agent id for corridor (country + currency + delivery).
   * Same flow as {@link getAgentName}: guard → service call → error check → return.
   */
  async getReceiveAgentId(
    params: IMoneyGramReceiveAgentIdParams
  ): Promise<string | undefined> {
    try {
      if (!this.service.getAgentId) {
        throw new Error('getAgentId not available');
      }
      const apiResponse = await this.service.getAgentId({
        countryIso3Code: params.countryIso3Code || params.receiveCountry,
        currencyIso3Code: params.currencyIso3Code || params.receiveCurrency,
        deliveryOptionCode: params.deliveryOptionCode || params.deliveryOption,
      });

      if (apiResponse.withError) {
        return undefined;
      }

      return apiResponse.defaultAgentId ?? undefined;
    } catch {
      return undefined;
    }
  }

  // ============================================
  // MISSING DETAILS
  // ============================================

  /**
   * Check for missing MoneyGram beneficiary details
   * Business logic: Apply business rules, determine navigation targets
   *
   * CURRENT IMPLEMENTATION:
   * - Focuses on example case: PAK-USD-BANK_DEPOSIT-MONEYGRAM
   * - Uses beneficiaryRequiredFieldsService.hasRequiredFields()
   * - Returns true if required fields are missing, false otherwise
   */
  /**
   * Get MoneyGram agent name/details
   * This is a MoneyGram-specific method, not part of the standard interface
   */
  async getAgentName(params: {
    agentId: string;
    countryCode: string;
    currency: string;
    deliveryOption: string;
  }): Promise<string | undefined> {
    try {
      if (!this.service.getMTODetails) {
        throw new Error('getMTODetails not available');
      }
      const apiResponse = await this.service.getMTODetails({
        receiveAgentID: params.agentId,
        countryIso3Code: params.countryCode,
        currencyIso3Code: params.currency,
        deliveryOptionCode: params.deliveryOption,
      });

      if (apiResponse.withError) {
        return undefined;
      }

      return apiResponse?.agentName;
    } catch {
      return undefined;
    }
  }

  /**
   * Resolve agent name from beneficiary details
   * Business logic: Check dynamic fields first, then fetch from API if needed
   * Implements IMTOAdapter.resolveAgentName for MoneyGram
   */
  async resolveAgentName(
    beneficiaryDetails: IBeneficiaryDetails,
    agentId?: string
  ): Promise<string | undefined> {
    // Check if this is a MoneyGram wallet transfer
    if (
      beneficiaryDetails?.deliveryOption !==
      getDeliveryOptionConstant(DeliveryOption.WALLET_TRANSFER) ||
      !agentId
    ) {
      return undefined;
    }

    // Check if bank name is already available in dynamic fields
    const bankNameField = beneficiaryDetails?.moneyGram?.dynamicFields?.find(
      (obj) => Object.keys(obj).includes('BANKNAME')
    );
    const bankName = bankNameField?.['BANKNAME'] as string | undefined;

    if (bankName && bankName.length > 0) {
      return bankName;
    }

    // Fetch agent name from API
    const countryCode = beneficiaryDetails?.countryCode;
    const currency = beneficiaryDetails?.receiverCurrency;
    const deliveryOption = beneficiaryDetails?.deliveryOption;

    if (!countryCode || !currency || !deliveryOption) {
      return undefined;
    }

    return this.getAgentName({
      agentId,
      countryCode,
      currency,
      deliveryOption,
    });
  }

  // ============================================
  // MTO SUPPORT CHECK
  // ============================================

  /**
   * Check if MoneyGram is supported for the given beneficiary details
   */
  isSupported(): boolean {
    return Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.TRANSFAST)?.entitled ?? false;
  }

  /**
   * Get transaction type for AML check
   * Business logic: MoneyGram-specific transaction type determination
   */
  getTransactionType(
    beneficiaryDetails: IBeneficiaryDetails
  ): string | undefined {
    return getMoneyGramTransactionRequestType();
  }

  /**
   * Build AML params with MoneyGram-specific fields
   * Business logic: MoneyGram includes firstNameMG/lastNameMG
   */
  buildAMLParams(baseParams: {
    transactionType: string;
    sendAmount: number;
    walletNumber: string;
    beneficiaryDetails: IBeneficiaryDetails;
    purposeOfTransfer?: string;
  }): Record<string, unknown> {
    // MoneyGram includes firstNameMG/lastNameMG
    return {
      transactionType: baseParams.transactionType,
      // Ensure sendAmount is a number, not a string (match legacy behavior)
      sendAmount: Number(baseParams.sendAmount),
      sendCurrency: getCurrencyConstant(Currency.SAR),
      senderInfo: { walletNumber: String(baseParams.walletNumber || '') },
      receiverInfo: {
        benificaryId: String(
          baseParams.beneficiaryDetails?.beneficiaryId || ''
        ),
        relationship: String(baseParams.beneficiaryDetails?.relationship || ''),
        purposeOfTransaction: String(baseParams.purposeOfTransfer || ''),
        nickname: String(baseParams.beneficiaryDetails?.nickName || ''),
        ...(baseParams.beneficiaryDetails?.fatherName != null && {
          fatherName: String(baseParams.beneficiaryDetails.fatherName),
        }),
        ...(baseParams.beneficiaryDetails?.grandFatherName != null && {
          grandFatherName: String(
            baseParams.beneficiaryDetails.grandFatherName
          ),
        }),
        firstNameMG: String(baseParams.beneficiaryDetails?.firstName || ''),
        lastNameMG: String(baseParams.beneficiaryDetails?.lastName || ''),
        nameInLocalTransfer:
          (baseParams.beneficiaryDetails?.firstName || '') +
          ' ' +
          (baseParams.beneficiaryDetails?.lastName || ''),
        country: this.getStringField(
          baseParams.beneficiaryDetails,
          'countryCode'
        ),
        currency: this.getStringField(
          baseParams.beneficiaryDetails,
          'receiverCurrency'
        ),
        // Match legacy: mobileNumber = receiverPhoneCountryCode + mobile
        mobileNumber:
          baseParams.beneficiaryDetails?.receiverPhoneCountryCode &&
            baseParams.beneficiaryDetails.mobile
            ? `${baseParams.beneficiaryDetails?.receiverPhoneCountryCode}${baseParams.beneficiaryDetails.mobile}`
            : undefined,
      },
      sanctionToken: baseParams?.beneficiaryDetails?.sanctionToken,
    };
  }

  /**
   * Execute AML check
   * Business logic: Orchestrates AML check for MoneyGram
   */
  async executeAMLCheck(params: {
    sendAmount: number;
    walletNumber: string;
    beneficiaryDetails: IBeneficiaryDetails;
    purposeOfTransfer?: string;
    amlExtraData?: Record<string, unknown>;
  }): Promise<any> {
    // Get transaction type
    const transactionType = this.getTransactionType(params.beneficiaryDetails);
    if (!transactionType) {
      return {
        withError: true,
        errorCode: 'INVALID_TRANSACTION_TYPE',
      };
    }

    // Build AML params
    const amlParams = this.buildAMLParams({
      transactionType,
      sendAmount: params.sendAmount,
      walletNumber: params.walletNumber,
      beneficiaryDetails: params.beneficiaryDetails,
      purposeOfTransfer: params.purposeOfTransfer,
    });

    // Call service (API layer)
    if (this.service.executeAMLCheck) {
      return this.service.executeAMLCheck(
       { ...amlParams as unknown as IAMLCheckParams, amlExtraData: params.amlExtraData }
      );
    }

    throw new Error('AML check not supported');
  }

  /**
   * Map validation result to OTP_Details
   * MoneyGram-specific OTP mapping logic
   */
  mapOTPDetails(validationResult: IValidationResult): IOTPMappingResult {
    if (!validationResult.validateResponse) {
      return { OTP_Details: undefined, validateResponse: undefined };
    }

    // The validateResponse may be mapped (has originalBody) or raw (legacy)
    // Extract the original body if it's a mapped response
    const mappedResponse = validationResult.validateResponse as {
      originalBody?: Record<string, unknown>;
      transferAmount?: number;
      [key: string]: unknown;
    };
    const rawBody =
      mappedResponse?.originalBody ?? validationResult.validateResponse;
    const body = rawBody as IMoneyGramValidateResponse['body'];

    // Transform validateResponse to legacy format
    const transformedValidateResponse = {
      txnAmt: body?.feeInfo?.validReceiveAmount
        ? body?.feeInfo?.validReceiveAmount
        : body?.feeInfo?.receiveAmounts?.totalReceiveAmount,
      txnCurrency: body?.feeInfo?.validReceiveCurrency
        ? body?.feeInfo?.validReceiveCurrency
        : body?.feeInfo?.receiveAmounts?.payoutCurrency,
      vatAmt: body?.feeInfo?.totalVatAmount,
      feeAmt: body?.feeInfo?.sendAmounts?.totalSendFees,
      total: body?.feeInfo?.sendAmounts?.totalAmountToCollect,
      discount: body?.feeInfo?.sendAmounts?.totalDiscountAmount,
      sendAmt: body?.feeInfo?.sendAmounts?.sendAmount,
      moneyGramBodyDetails: body?.executeBody,
      estimatedAmount: false, // MoneyGram doesn't have estimatedReceiveAmount in feeInfo
    };

    // Build OTP_Details
    const OTP_Details = {
      purpose: getOTPPurposeConstant(
        OTPPurpose.INTERNATIONAL_BENEFICIARY_TRANSFER
      ),
      params: {
        mgiTransactionSessionID: String(body?.mgiTransactionSessionID || ''),
        amlTransactionCheckId: String(body?.amlId || ''),
        AMOUNT: parseFloat(
          String(body?.feeInfo?.sendAmounts?.sendAmount || 0)
        ).toString(),
      },
    };

    // Headers to set
    const headers: Record<string, string> | undefined = body?.token
      ? {
        moneygramSignature: String(body.token),
        xAmlSecurityToken: '',
      }
      : undefined;

    return {
      OTP_Details,
      validateResponse: transformedValidateResponse,
      headers,
    };
  }

  /**
   * Extract promo code data from validation result
   * Business logic: MoneyGram-specific promo code data extraction
   */
  extractPromoCodeData(
    validationResult: IValidationResult,
    promoCode?: string,
    isReferralCode?: boolean
  ): IPromoCodeData {
    const body =
      (validationResult.validateResponse as IMoneyGramValidateResponse['body']) ||
      {};

    if (!body?.feeInfo) {
      return {
        discount: 0,
        isValidPromoCode: false,
        extractedData: {
          validateResponse: body,
          resultData: {},
        },
      };
    }

    const feeInfo = body.feeInfo;
    const sendAmounts = feeInfo.sendAmounts || {
      sendAmount: 0,
      totalSendFees: 0,
      totalAmountToCollect: 0,
      totalDiscountAmount: 0,
    };
    const receiveAmounts = feeInfo.receiveAmounts || {
      totalReceiveAmount: 0,
      payoutCurrency: '',
    };

    // Build OTP_Details for MoneyGram
    const OTP_Details = {
      purpose: getOTPPurposeConstant(
        OTPPurpose.INTERNATIONAL_BENEFICIARY_TRANSFER
      ),
      params: {
        mgiTransactionSessionID: body.mgiTransactionSessionID || '',
        amlTransactionCheckId: body.amlId || '',
        AMOUNT: String(sendAmounts.sendAmount || 0),
      },
    };

    const discount = sendAmounts.totalDiscountAmount || 0;
    // Referral codes are always valid regardless of discount (benefit is cashback, not a fee discount)
    const isValidPromoCode = Boolean(isReferralCode) || discount > 0;

    const mgBodyWithToken = body as { token?: string };
    const headers = mgBodyWithToken?.token
      ? {
        moneygramSignature: String(mgBodyWithToken.token),
        xAmlSecurityToken: '',
      }
      : undefined;

    return {
      discount,
      isValidPromoCode,
      headers,
      extractedData: {
        validateResponse: body,
        resultData: {
          sendAmt: sendAmounts.sendAmount,
          sendAmtTotal: sendAmounts.totalAmountToCollect,
          receivedAmt: feeInfo.validReceiveAmount
            ? feeInfo.validReceiveAmount
            : receiveAmounts.totalReceiveAmount,
          receivedCurrency: feeInfo.validReceiveCurrency
            ? feeInfo.validReceiveCurrency
            : receiveAmounts.payoutCurrency,
        },
        OTP_Details,
        executeData: body.executeBody as Record<string, unknown> | undefined,
        transferParameters: {
          mgiTransactionSessionID: body.mgiTransactionSessionID,
          amlTransactionCheckId: body.amlId,
        },
      },
    };
  }

  /**
   * Build transaction details for success screen
   * MoneyGram-specific transaction details building
   */
  buildTransactionDetails(params: {
    beneficiaryDetails: IBeneficiaryDetails;
    resultData: ITransactionResultData | Record<string, unknown>;
    receiverName: string;
    walletName?: string;
    t: (key: string) => string;
  }): ITransactionDetails {
    const { beneficiaryDetails, resultData, receiverName, walletName, t } =
      params;

    const moneyGramInfo = beneficiaryDetails?.moneyGram?.dynamicFields?.filter(
      (obj: Record<string, unknown>) => Object.keys(obj).includes('BANKNAME')
    );

    const typedResultData = resultData as ITransactionResultData;
    const bankNameFromIFSC = (params as { bankNameFromIFSC?: string })
      .bankNameFromIFSC;

    return {
      transactionDateAndTime: new Date().toISOString(),
      transactionRequestType: typedResultData.transactionRequestType as
        | string
        | undefined,
      transactionRequestTypeValue:
        typedResultData.transactionRequestTypeValue as string | undefined,
      referenceNumber: typedResultData.referenceNumber as string | undefined,
      urpayReference: typedResultData.urpayReference as string | undefined,
      message:
        beneficiaryDetails?.deliveryOption?.toLowerCase() === getDeliveryOptionConstant(DeliveryOption.WILL_CALL)
          ? '\n' + t('beneficiaries.messages.MGLocations')
          : undefined,
      MTO: getTransferOptionConstant(TransferOption.MONEYGRAM),
      transferOption: getTransferOptionConstant(TransferOption.MONEYGRAM),
      deliveryOption: beneficiaryDetails?.deliveryOption,
      receivedCurrency: typedResultData.receivedCurrency as string | undefined,
      receivedCountryISO: beneficiaryDetails?.countryCode,
      receivedAmount: typedResultData.receivedAmt as number | undefined,
      receiver: receiverName,
      sendAmount: typedResultData.sendAmt as number | undefined,
      walletName: walletName,
      bankName:
        (moneyGramInfo?.[0] as { BANKNAME?: string })?.BANKNAME ||
        bankNameFromIFSC,
      service: t(
        'beneficiaries.' + getTransferOptionConstant(TransferOption.MONEYGRAM)
      ),
      status: t('Sent.Status'),
    };
  }





  private mapFields(
    source: Record<string, unknown> | undefined,
    options: {
      optionMode: 'display' | 'value';
      normalizeOptionKey?: boolean;
      stringifyValues?: boolean;
      skipKeys?: string[];
    }
  ): Record<string, unknown> {
    const mappedValues: Record<string, unknown> = {};

    // Build set of keys that have _option variants with actual values (for skipping scalar equivalents)
    const keysWithOptions = new Set<string>();
    if (options.normalizeOptionKey) {
      Object.keys(source || {}).forEach((key) => {
        // Only add to keysWithOptions if the _option field has a non-null/undefined value
        if (key.endsWith('_option') && (source?.[key] ?? null) != null) {
          keysWithOptions.add(key.replace(/_option$/, ''));
        }
      });
    }

    Object.entries(source || {}).forEach(([key, value]) => {
      // Skip internal metadata keys
      if (key.endsWith('_dynamic')) return;

      if (options.skipKeys?.includes(key)) {
        return;
      }

      // Skip non-option field if it has an _option counterpart
      if (
        options.normalizeOptionKey &&
        !key.endsWith('_option') &&
        keysWithOptions.has(key)
      ) {
        return;
      }

      const isOptionKey = key.endsWith('_option');
      const mappedKey =
        isOptionKey && options.normalizeOptionKey
          ? key.replace(/_option$/, '')
          : key;

      let mappedValue: unknown;

      if (isOptionKey) {
        if (options.optionMode === 'display') {
          mappedValue = findLabelValue(value);
        } else if (typeof value === 'object' && value !== null) {
          const optionValue = value as { code?: unknown; value?: unknown, label?: unknown };
          if (key.includes('BANKNAME')) {
            mappedValue = `${optionValue.code ?? optionValue.value}-${optionValue?.label}`;
          } else {
            mappedValue = optionValue.code ?? optionValue.value;

          }
        } else {
          mappedValue = value;
        }
      } else {
        mappedValue = value;
      }

      if (mappedValue == null) {
        return;
      }

      mappedValues[mappedKey] = options.stringifyValues
        ? String(mappedValue)
        : mappedValue;
    });

    return mappedValues;
  }

  mapBeneficiaryCreationConfirmationFields(
    beneficiaryDetails: IBeneficiaryDetails
  ): IBeneficiaryDetails {
    const { beneficiary, moneyTransferOperators } = beneficiaryDetails;
    const extracted = this.extractMTOData((moneyTransferOperators || {}) as Record<string, unknown>);
    const moneyGram = extracted?.data;
    const rest = extracted?.rest ?? moneyTransferOperators ?? {};

    const mappedBeneficiaryDetails = this.mapFields(
      beneficiary as Record<string, unknown> | undefined,
      {
        optionMode: 'display',
        normalizeOptionKey: true,
      }
    );

    const mappedBeneficiary: IBeneficiaryDetails = {
      beneficiary: mappedBeneficiaryDetails,
      moneyTransferOperators: {
        ...rest,
      },
    };

    if (!moneyGram) {
      return mappedBeneficiary;
    }

    mappedBeneficiary.moneyTransferOperators!.moneyGram =
      this.mapFields(moneyGram as Record<string, unknown>, {
        optionMode: 'display',
        normalizeOptionKey: true,
        stringifyValues: true,
        skipKeys: ['agentId', 'walletFullName'],
      });

    this.promoteCommonFieldsFromMTO(moneyGram as Record<string, unknown>, mappedBeneficiary);

    return mappedBeneficiary;
  }

  mapBeneficiaryCreationValidationFields(
    beneficiaryDetails: IBeneficiaryDetails
  ): IBeneficiaryDetails {
    const { beneficiary, moneyTransferOperators } = beneficiaryDetails;
    const extracted = this.extractMTOData((moneyTransferOperators || {}) as Record<string, unknown>);
    const moneyGram = extracted?.data;
    const rest = extracted?.rest ?? moneyTransferOperators ?? {};

    const mappedBeneficiary: IBeneficiaryDetails = {
      beneficiary: this.mapFields(
        beneficiary as Record<string, unknown> | undefined,
        {
          optionMode: 'value',
          normalizeOptionKey: true,
        }
      ),
      moneyTransferOperators: {
        ...rest,
        moneyGram: {},
      },
    };

    if (!moneyGram) {
      return mappedBeneficiary;
    }

    const moneyGramValues = this.mapFields(
      moneyGram as Record<string, unknown>,
      {
        optionMode: 'value',
        normalizeOptionKey: true,
        stringifyValues: true,
      }
    ) as Record<string, string>;

    if (Object.keys(moneyGramValues).length > 0) {
      const { agentId, accountNumber, ...restValues } = moneyGramValues;

      // Only fields with dynamic: true go into keyValuePair
      const dynamicEntries = Object.entries(moneyGramValues).filter(
        ([key]) => (moneyGram as any)?.[`${key}_dynamic`] === true,
      );

      mappedBeneficiary.moneyTransferOperators = {
        moneyGram: {
          ...restValues,
          agentId: agentId ?? undefined,
          iban:
            beneficiary?.deliveryOption?.toLowerCase() === getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT)
              ? accountNumber ?? undefined
              : undefined,
          accountNumber: accountNumber ?? undefined,
          dynamicFields: JSON.stringify({
            keyValuePair: dynamicEntries.map(
              ([key, value]) => ({
                [key]: value,
              })
            ),
          }),
        },
      };
    }

    this.promoteCommonFieldsFromMTO(moneyGram as Record<string, unknown>, mappedBeneficiary);

    return mappedBeneficiary;
  }

  mapBeneficiaryCreationExecutionFields(
    beneficiaryDetails: IBeneficiaryDetails
  ): IBeneficiaryDetails {
    const { beneficiary, moneyTransferOperators } = beneficiaryDetails;
    const extracted = this.extractMTOData((moneyTransferOperators || {}) as Record<string, unknown>);
    const moneyGram = extracted?.data;
    const rest = extracted?.rest ?? moneyTransferOperators ?? {};

    const mappedBeneficiary: IBeneficiaryDetails = {
      beneficiary: this.mapFields(
        beneficiary as Record<string, unknown> | undefined,
        {
          optionMode: 'value',
          normalizeOptionKey: true,
        }
      ),
      moneyTransferOperators: {
        ...rest,
        moneyGram: {},
      },
    };

    if (!moneyGram) {
      return mappedBeneficiary;
    }


    const moneyGramValues = this.mapFields(
      moneyGram as Record<string, unknown>,
      {
        optionMode: 'value',
        normalizeOptionKey: true,
        stringifyValues: true,
      }
    ) as Record<string, string>;

    if (Object.keys(moneyGramValues).length > 0) {
      // Extract all values except _option keys (already resolved by mapFields)
      const { agentId, accountNumber, ...restValues } = moneyGramValues;

      // Only fields with dynamic: true go into keyValuePair
      const dynamicEntries = Object.entries(moneyGramValues).filter(
        ([key]) => (moneyGram as any)?.[`${key}_dynamic`] === true,
      );

      if (accountNumber) {
        dynamicEntries.push(['accountNumber', accountNumber]);
      }

      mappedBeneficiary.moneyTransferOperators = {
        moneyGram: {
          ...restValues,
          agentId: agentId ?? undefined,
          iban:
            beneficiary?.deliveryOption?.toLowerCase() === getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT)
              ? accountNumber ?? undefined
              : undefined,
          accountNumber: accountNumber ?? undefined,
          dynamicFields: {
            keyValuePair: dynamicEntries.map(
              ([key, value]) => ({
                [key]: value,
              })
            ),
          },
        },
      };
    }

    this.promoteCommonFieldsFromMTO(moneyGram as Record<string, unknown>, mappedBeneficiary);

    return mappedBeneficiary;
  }

  mapBeneficiaryReplaceExecutionFields(
    originBeneficiaryDetails: IBeneficiaryDetails,
    updatedBeneficiaryDetails: IBeneficiaryDetails,
  ): IBeneficiaryDetails {
    const mapped = this.mapBeneficiaryCreationExecutionFields(updatedBeneficiaryDetails);
    const originMTO = this.extractMTOData(
      (originBeneficiaryDetails.moneyTransferOperators || {}) as Record<string, unknown>,
    );

    const mappedMoneyGram = this.stripEmpty(
      (mapped.moneyTransferOperators as any)?.moneyGram ?? {},
    );

    // If mapped dynamicFields has an empty keyValuePair, remove it so
    // the original dynamicFields (with actual entries) is preserved.
    if (
      mappedMoneyGram.dynamicFields &&
      Array.isArray(mappedMoneyGram.dynamicFields.keyValuePair) &&
      mappedMoneyGram.dynamicFields.keyValuePair.length === 0
    ) {
      delete mappedMoneyGram.dynamicFields;
    }

    return {
      beneficiary: {
        ...this.stripMetadata(originBeneficiaryDetails.beneficiary ?? {}),
        ...this.stripEmpty(mapped.beneficiary ?? {}),
      },
      moneyTransferOperators: {
        moneyGram: {
          ...this.stripMetadata((originMTO?.data ?? {}) as Record<string, unknown>),
          ...mappedMoneyGram,
        },
      },
    };
  }

}
