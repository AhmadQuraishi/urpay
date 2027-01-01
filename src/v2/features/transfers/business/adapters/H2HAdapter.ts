/**
 * H2H Adapter
 *
 * Business logic layer for H2H transfers.
 * Handles transformations, validations, and business rules.
 * Delegates API calls to H2HService.
 */

import { Util } from 'urpay/utils';
import { TermsAndConditions } from 'src/v2/constants/termsAndConditions';
import {
  IEstimatePriceParams,
  IPriceEstimateResult,
  IValidateTransferParams,
  IValidationResult,
  IExecuteTransferParams,
  IExecutionResult,
  IAMLResult,
  ITransactionDetails,
  ITransactionResultData,
  IOTPMappingResult,
  IPromoCodeData,
  IBeneficiaryDetails,
} from '../types';
// buildFormFieldsFromAPI no longer needed - using Firestore FormConfig directly
import { MTOBaseAdapter } from './base/MTOBaseAdapter';
import { MTO } from '../types';
import {
  TransferOption,
  getTransferOptionConstant,
  Currency,
  getCurrencyConstant,
  DeliveryOption,
  getDeliveryOptionConstant,
  OTPPurpose,
  getOTPPurposeConstant,
} from '../constants';
import { IMTOService } from '../services/mto';
import { IAMLCheckParams } from '../services/mto/base/MTOBaseService';
import { findLabelValue } from '../utils/displayLabel';
import { getPurposeOfTransferFromFirestore } from '../firestore';
import type { IRequiredFieldsParams } from '../services/types';
import type { BeneficiaryField, IRequiredFieldsResponse } from '../../api/BeneficiaryRequiredFields.types';
import { getBeneficiaryFieldsFromFirestore } from '../firestore';
import { mergeFieldsBySpecificity } from '../../utils/fieldUtils';
import { getFieldValueFromBeneficiary } from '../utils/getFieldValueFromBeneficiary';
import languageUtil from 'urpay/utils/languageUtil';
import type {IConfirmationAmounts} from './base/IMTOAdapter';
/**
 * H2H Adapter
 *
 * Contains all H2H business logic.
 * Uses H2HService for API calls.
 */
export class H2HAdapter extends MTOBaseAdapter {
  constructor(service: IMTOService) {
    super(service);
  }

  mapConfirmationAmounts(
    response: Record<string, any>
  ): IConfirmationAmounts {
    const fee = response.fees?.[0];

    return {
      transferAmount: response.sourceAmount?.value,
      fees: fee?.feeAmount?.value ?? response.charges,
      vat: fee?.vatAmount?.value ?? response.vat,
      totalAmount:
        response.totalAmountToCollect ?? response.totalDebitAmount?.value,
      receiveAmount:
        response.targetAmount?.value ?? response.beneficiaryReceivingAmount,
      receiveCurrency: response.targetAmount?.currency,
      exchangeRate: response.rate,
    };
  }

  /**
   * Check if this MTO supports promo codes
   * H2H supports promo codes
   */
  supportsPromoCode(): boolean {
    return true;
  }

  /**
   * All known key variants for H2H.
   * Used for identification and extracting MTO data from objects.
   */
  getMTOKeys(): string[] {
    return [
      getTransferOptionConstant(TransferOption.H2H),
      'hostToHost',
      'H2H',
      'h2h',
      'HostToHost',
      'HOSTTOHOST',
    ];
  }

  /**
   * Get the MTO enum value for H2H
   */
  getMTOEnum(): MTO {
    return MTO.H2H;
  }

  /**
   * Get the normalized ID string constant for H2H
   */
  getNormalizedId(): string {
    return getTransferOptionConstant(TransferOption.H2H);
  }

  /**
   * H2H stores wallet/bank fields inside nested objects after creation,
   * but the required-fields API uses flat names.
   */
  protected getNestedFieldAliases(): Record<string, { parent: string; key: string }> {
    return {
      beneficiaryWalletOperator: { parent: 'wallet', key: 'walletOperator' },
      beneficiarymobileCountryCode: { parent: 'wallet', key: 'mobileCountryCode' },
      beneficiaryWalletNumber: { parent: 'wallet', key: 'walletNumber' },
      bankCode: { parent: 'bank', key: 'bankCode' },
    };
  }

  /**
   * Get purpose-of-transfer options for H2H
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
   * H2H is responsible for extracting its own bank name
   */
  getBankName(beneficiaryDetails: IBeneficiaryDetails): string | undefined {
    const h2h = beneficiaryDetails.hostToHost;
    return (
      (h2h as { bank?: { bankNameEn?: string } })?.bank?.bankNameEn ||
      (h2h as { bankName?: { bank?: { bankNameEn?: string } } })?.bankName?.bank
        ?.bankNameEn
    );
  }

  /**
   * Get account number from beneficiary details
   * H2H is responsible for extracting its own account number
   */
  getAccountNumber(
    beneficiaryDetails: IBeneficiaryDetails
  ): string | undefined {
    return (beneficiaryDetails.hostToHost as { accountNumber?: string })
      ?.accountNumber;
  }

  /**
   * Get icon path for H2H (UI layer)
   */
  getIconPath(): string {
    return 'H2H';
  }

  /**
   * Get translation key for H2H name (UI layer)
   */
  getMTOName(): string {
    return 'TahweelAlrajhi.MTOs';
  }

  /**
   * Get terms and conditions URL for H2H (UI layer)
   */
  getTermsUrl(): string {
    return TermsAndConditions.GeneralTermsUrl;
    // return TermsAndConditions.H2HTermsUrl;
  }

  // ============================================
  // PRICE ESTIMATION
  // ============================================

  /**
   * Estimate price for H2H transfer
   * Business logic: Transform params, call service, transform response
   */
  async estimatePrice(
    params: Omit<IEstimatePriceParams, 'mto'>
  ): Promise<IPriceEstimateResult> {
    // Business logic: Build request object - H2H API requires transactionRequestType and walletNumber
    const requestParams: any = {
      targetCountry: params.receiveCountry,
      targetCurrency: params.receiveCurrency,
    };

    // Business logic: Match old implementation - pass sourceAmount/targetAmount with undefined for the other
    if (params.sendAmount != null) {
      requestParams.sourceAmount = Number(params.sendAmount);
      requestParams.targetAmount = undefined;
    } else if (params.receiveAmount != null) {
      requestParams.targetAmount = Number(params.receiveAmount);
      requestParams.sourceAmount = undefined;
    } else {
      throw new Error(
        'Either sendAmount or receiveAmount must be provided for H2H price estimation'
      );
    }

    // Business logic: Derive transactionRequestType from deliveryOption if not provided
    if (params.transactionRequestType) {
      requestParams.transactionRequestType = params.transactionRequestType;
    } else if (params.deliveryOption) {
      requestParams.transactionRequestType = this.deriveTransactionRequestType(params.deliveryOption);
    }

    // Business rule: H2H API REQUIRES walletNumber (as string, not number)
    if (params.walletNumber != null) {
      requestParams.walletNumber = String(params.walletNumber);
    } else {
      throw new Error('Wallet number is required for H2H price estimation');
    }

    // Call service (API layer)
    const apiResponse = await this.service.estimatePrice(requestParams);

    // Transform API response to business result
    // Use fallback to standard properties if extended properties are not available
    return {
      withError: false,
      sendAmount: apiResponse?.debitAmount?.value ?? 0,
      sendAmountIncludeFeesAndVat: apiResponse?.totalDebitAmount?.value ?? 0,
      receiveAmount: apiResponse?.foreignCurrencyAmount ?? 0,
      receiveAmountIncludeFeesAndVat:
        apiResponse?.foreignCurrencyAmountIncludeFees ?? 0,
      exchangeRate: String(
        apiResponse?.fxRate ?? apiResponse?.exchangeRate ?? ''
      ),
      fee: apiResponse?.fees?.[0]?.feeAmount?.value ?? apiResponse?.fee ?? 0,
      vat: apiResponse?.fees?.[0]?.vatAmount?.value ?? apiResponse?.vat ?? 0,
      deliveryOption: params.deliveryOption || '',
      foreignCurrency: apiResponse?.foreignCurrency,
      moreInfoNeeded: false, // H2H doesn't have beneficiaryDetails in estimate params
    };
  }

  // ============================================
  // TRANSFER VALIDATION
  // ============================================

  /**
   * Validate H2H transfer
   * Business logic: AML checks, business rules, coordinate with service
   */
  async validate(
    params: Omit<IValidateTransferParams, 'mto'>,
    amlResult: IAMLResult
  ): Promise<IValidationResult> {
    // Business rule: Check AML result first
    const amlError = this.checkAMLResult(amlResult);
    if (amlError) {
      return amlError;
    }

    // Set AML security token in API headers
    this.setAMLToken(amlResult);

    const includeFeesAndVatOnSender = Boolean(params.includeFeesAndVatOnSender);

    const sendAmount = params.sendAmount; // WITHOUT fees

    const receiveAmount = includeFeesAndVatOnSender
      ? params.receiveAmount // WITHOUT fees (fees deducted from sender)
      : params.receiveAmountIncludeFeesAndVat; // WITH fees (fees deducted from receiver amount)

    // Transform business params to API params
    const apiParams = {
      ...this.buildCodePayload(params.code),
      amlTransactionCheckId: amlResult.amlTransactionCheckId,
      sourceAmount: {
        currency: 'SAR',
        value: Number(sendAmount ?? 0),
      },
      targetAmount: {
        currency: params.beneficiaryDetails?.receiverCurrency,
        value: Number(receiveAmount ?? 0),
      },
      // Backend expects explicit receiveAmount
      receiveAmount: Number(receiveAmount ?? 0),
      // Match legacy includesFees calculation
      sendAmountIncludingFees: !includeFeesAndVatOnSender,
      sourceWalletNumber: params.sourceWalletNumber,
      transactionRequestType:
        params.beneficiaryDetails?.hostToHost?.transactionRequestType
        || this.deriveTransactionRequestType(params.beneficiaryDetails?.deliveryOption),
      targetBeneficiaryId: this.getStringField(
        params.beneficiaryDetails,
        'beneficiaryId'
      ),
      purposeOfTransfer: String(params.purposeOfTransfer || ''),
      targetCountry: this.getStringField(
        params.beneficiaryDetails,
        'countryCode'
      ),
      sourceConsumerId: String(params.sourceConsumerId || ''),
      ...(params.isGlobalWallet ? { isGlobalWallet: true } : {}),
      vCashAmount: params.vCashAmount,
    };

    // Call service (API layer)
    const apiResponse = await this.service.validate(apiParams);

    if (apiResponse.withError) {
      return this.handleServiceError(apiResponse, 'H2H validation failed');
    }

    this.setValidationToken(apiResponse.token);

    // Transform API response to business result
    return {
      withError: false,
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
   * Execute H2H transfer
   * Business logic: Transform params, call service, transform response
   */
  async execute(
    params: Omit<IExecuteTransferParams, 'mto'>
  ): Promise<IExecutionResult> {
    // Extract original body from mapped response if it exists
    // The validateResponse may be mapped (has originalBody) or raw (legacy)
    const executeData =
      (params.validateResponse as { originalBody?: Record<string, unknown> })
        ?.originalBody ?? params.validateResponse;

    // Call service (API layer)
    const apiResponse = await this.service.execute(executeData);

    if (apiResponse.withError) {
      return {
        withError: true,
        success: false,
        error: apiResponse.errorCode || 'H2H execution failed',
        errorCode: apiResponse.errorCode,
      };
    }

    // Transform API response to business result
    return {
      withError: false,
      success: true,
      resultData: {
        ...(params.resultData || {}),
        urpayReference: apiResponse.transactionReferenceId,
        transactionReferenceId: apiResponse.transactionReferenceId,
        referenceNumber: apiResponse.referenceNumber,
        estimatedDeliveryDate: apiResponse.expectedDateOfDelivery,
        transactionRequestTypeValue: getTransferOptionConstant(
          TransferOption.H2H
        ),
        ...this.mapVCashResult(apiResponse),
      },
      executeData: {
        bulkId: apiResponse?.bulkId,
        requestId: apiResponse?.requestId,
      },
    };
  }

  // ============================================
  // MISSING DETAILS
  // ============================================

  /**
   * Check for missing H2H beneficiary details
   *
   * CURRENT IMPLEMENTATION:
   * - Uses beneficiaryRequiredFieldsService.hasRequiredFields() to check missing fields
   * - All field requirements come from Firestore JSON (no hardcoded logic)
   */
  // ============================================
  // MTO SUPPORT CHECK
  // ============================================

  /**
   * Check if H2H is supported for the given beneficiary details
   */
  isSupported(): boolean {
    return Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.H2H)?.entitled ?? false;
  }

  /**
   * Get transaction type for AML check
   * Business logic: H2H-specific transaction type determination
   */
  getTransactionType(
    beneficiaryDetails: IBeneficiaryDetails
  ): string | undefined {
    return beneficiaryDetails?.hostToHost?.transactionRequestType
      || this.deriveTransactionRequestType(beneficiaryDetails?.deliveryOption);
  }

  /**
   * Derive H2H transactionRequestType from the beneficiary's deliveryOption.
   * Legacy mapping:
   *   WILL_CALL       → H2H_CASH
   *   BANK_DEPOSIT    → H2H_ACCOUNT_DEPOSIT
   *   DIRECT_TO_ACCT  → H2H_WALLET_TRANSFER
   */
  private deriveTransactionRequestType(
    deliveryOption: string | undefined
  ): string | undefined {
    if (!deliveryOption) return undefined;
    const normalized = deliveryOption.toUpperCase();
    switch (normalized) {
      case DeliveryOption.WILL_CALL:
        return 'H2H_CASH';
      case DeliveryOption.BANK_DEPOSIT:
        return 'H2H_ACCOUNT_DEPOSIT';
      case DeliveryOption.DIRECT_TO_ACCT:
        return 'H2H_WALLET_TRANSFER';
      default:
        return undefined;
    }
  }

  /**
   * Build AML params with H2H-specific fields
   * Business logic: H2H includes firstNameMG/lastNameMG
   */
  buildAMLParams(baseParams: {
    transactionType: string;
    sendAmount: number;
    walletNumber: string;
    beneficiaryDetails: IBeneficiaryDetails;
    purposeOfTransfer?: string;
  }): Record<string, unknown> {
    // H2H includes firstNameMG/lastNameMG

    return {
      transactionType: baseParams.transactionType,
      sendAmount: baseParams.sendAmount,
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
      },
      sanctionToken: baseParams?.beneficiaryDetails?.sanctionToken,
    };
  }

  /**
   * Execute AML check
   * Business logic: Orchestrates AML check for H2H
   */
  async executeAMLCheck(params: {
    sendAmount: number;
    walletNumber: string;
    beneficiaryDetails: IBeneficiaryDetails;
    purposeOfTransfer?: string;
    amlExtraData?: Record<string, unknown>;
  }): Promise<any> {
    return this.executeAMLCheckTemplate({
      ...params,
      getTransactionType: (bd) => this.getTransactionType(bd),
      buildAMLParams: (baseParams) =>
        this.buildAMLParams(baseParams) as unknown as IAMLCheckParams,
    });
  }

  /**
   * Map validation result to OTP_Details
   * H2H-specific OTP mapping logic
   */
  mapOTPDetails(validationResult: IValidationResult): IOTPMappingResult {
    if (!validationResult.validateResponse) {
      return {
        withError: false,
        OTP_Details: undefined,
        validateResponse: undefined,
      };
    }

    const body = validationResult.validateResponse as Record<string, unknown>;
    const sourceAmount = body?.sourceAmount as { value?: number } | undefined;
    const totalDebitAmount = body?.totalDebitAmount as
      | { value?: number }
      | undefined;
    // Use totalDebitAmount if available, otherwise sourceAmount, fallback to 0
    const amount = totalDebitAmount?.value || sourceAmount?.value || 0;

    const OTP_Details = {
      purpose: getOTPPurposeConstant(OTPPurpose.H2H_TRANSFER),
      params: {
        amlTransactionCheckId: body?.amlTransactionCheckId || '',
        AMOUNT: this.parseAmount(amount, 0).toString(),
      },
    };

    return {
      withError: false,
      OTP_Details,
      validateResponse: body,
    };
  }

  /**
   * Extract promo code data from validation result
   * Business logic: H2H-specific promo code data extraction
   */
  extractPromoCodeData(
    validationResult: IValidationResult,
    promoCode?: string,
    isReferralCode?: boolean
  ): IPromoCodeData {
    const body =
      (validationResult.validateResponse as Record<string, unknown>) || {};

    const sourceAmount = body?.sourceAmount as { value?: number } | undefined;
    const totalDebitAmount = body?.totalDebitAmount as
      | { value?: number }
      | undefined;
    const targetAmount = body?.targetAmount as
      | { value?: number; currency?: string }
      | undefined;

    return {
      discount: 0, // H2H doesn't have discount
      isValidPromoCode: true,
      extractedData: {
        validateResponse: body,
        resultData: {
          sendAmt: sourceAmount?.value,
          sendAmtTotal: totalDebitAmount?.value,
          receivedAmt: targetAmount?.value,
          receivedCurrency: targetAmount?.currency,
        },
      },
    };
  }

  /**
   * Build transaction details for success screen
   * H2H-specific transaction details building
   */
  buildTransactionDetails(params: {
    beneficiaryDetails: IBeneficiaryDetails;
    resultData: ITransactionResultData | Record<string, unknown>;
    receiverName: string;
    walletName?: string;
    t: (key: string) => string;
  }): ITransactionDetails {
    const { beneficiaryDetails, resultData, receiverName, walletName, t } = params;
    const h2h = beneficiaryDetails?.hostToHost;
    const typedResultData = resultData as ITransactionResultData;
    const walletNameValue =
      (h2h?.wallet as { walletName?: string } | undefined)?.walletName ||
      walletName;
    const bankNameValue =
      typeof h2h?.bankName === 'object' && h2h.bankName !== null
        ? (h2h.bankName as { bank?: { bankNameEn?: string } }).bank?.bankNameEn
        : undefined;

    return {
      transactionDateAndTime: new Date().toISOString(),
      transactionRequestType:
        typedResultData.transactionRequestType ||
        this.deriveTransactionRequestType(beneficiaryDetails?.deliveryOption),
      transactionRequestTypeValue:
        typedResultData.transactionRequestTypeValue as string | undefined,
      referenceNumber: typedResultData.referenceNumber as string | undefined,
      urpayReference: typedResultData.urpayReference as string | undefined,
      MTO: getTransferOptionConstant(TransferOption.H2H),
      transferOption: getTransferOptionConstant(TransferOption.H2H),
      deliveryOption: beneficiaryDetails?.deliveryOption,
      receivedCurrency: typedResultData.receivedCurrency as string | undefined,
      receivedCountryISO: beneficiaryDetails?.countryCode,
      receivedAmount: typedResultData.receivedAmt as number | undefined,
      receiver: receiverName,
      sendAmount: typedResultData.sendAmt as number | undefined,
      walletName: walletNameValue,
      bankName:
        bankNameValue ||
        languageUtil.translate({
          en: h2h?.bank?.bankNameEn,
          ar: h2h?.bank?.bankNameAr,
        }),
      service: t(
        'beneficiaries.' + getTransferOptionConstant(TransferOption.H2H)
      ),
      status: t('Sent.Status'),
    };
  }

  // ============================================
  // H2H REQUIRED FIELDS OVERRIDES
  // ============================================

  /**
   * Override getRequiredFields — H2H does NOT default to MoneyGram for bank_deposit.
   * It uses its own adapter/service for field resolution.
   */
  async getRequiredFields(
    params: IRequiredFieldsParams
  ): Promise<IRequiredFieldsResponse> {
    try {
      if (!this.areParamsValid(params)) {
        return { commonFields: [], additionalFields: {} };
      }

      const normalizedParams = this.normalizeParams(params);
      const selectedMto = this.getNormalizedId();

      const { commonFields, mtoFields } = await getBeneficiaryFieldsFromFirestore({
        ...normalizedParams,
        mto: selectedMto,
      });

      let additionalFields: Record<string, any[]> = {};
      console.log("🚀 ~ H2HAdapter ~ getRequiredFields ~ additionalFields:", additionalFields)

      if (
        [
          getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT),
          getDeliveryOptionConstant(DeliveryOption.DIRECT_TO_ACCT),
        ].includes(normalizedParams.deliveryOption)
      ) {
        // H2H uses its own service for API override — does NOT fall back to MoneyGram
        additionalFields = await this.overrideH2HFieldsWithAPI(
          mtoFields,
          selectedMto,
          params
        );
      } else {
        additionalFields = mtoFields;
      }

      return { commonFields, additionalFields };
    } catch (error) {
      console.error('[H2HAdapter] Error fetching required fields:', error);
      throw error;
    }
  }

  /**
   * Override getMissingFields — H2H does NOT default to MoneyGram for BANK_DEPOSIT.
   */
  async getMissingFields(
    params: IRequiredFieldsParams,
    beneficiaryDetails: IBeneficiaryDetails
  ): Promise<IRequiredFieldsResponse> {
    // H2H always uses its own mtoId — never falls back to moneyGram
    const mtoId = this.getNormalizedId();
    const { commonFields, additionalFields } = await this.getRequiredFields(params);

    const filteredCommon = commonFields.filter(
      (field) => !this.isFieldSatisfied(field, beneficiaryDetails, mtoId)
    );

    // If any name field is missing, include all name fields
    const finalCommon = this.includeAllNameFieldsIfAnyMissing(filteredCommon, commonFields);

    const filteredAdditional: Record<string, BeneficiaryField[]> = {};
    Object.entries(additionalFields).forEach(([mtoKey, fields]) => {
      const missing = fields.filter(
        (field) =>
          !this.isFieldSatisfied(field, beneficiaryDetails, mtoKey, {
            includeTopLevel: false,
          })
      );
      if (missing.length > 0) {
        filteredAdditional[mtoKey] = this.sortByDisplayOrder(missing);
      }
    });

    return {
      commonFields: this.sortByDisplayOrder(finalCommon),
      additionalFields: filteredAdditional,
    };
  }

  /**
   * Override hasRequiredFields — delegates to H2H-specific getMissingFields
   */
  async hasRequiredFields(
    params: IRequiredFieldsParams,
    beneficiaryDetails: IBeneficiaryDetails
  ): Promise<{
    hasMissingFields: boolean;
    commonFields: BeneficiaryField[];
    additionalFields: Record<string, BeneficiaryField[]>;
  }> {
    try {
      const { commonFields, additionalFields } =
        await this.getMissingFields(params, beneficiaryDetails);

      // Only required missing fields should trigger the missing-details screen.
      const hasMissingFields =
        commonFields.some((field) => this.isFieldRequired(field)) ||
        Object.values(additionalFields).some((fields) =>
          fields.some((field) => this.isFieldRequired(field)),
        );

      return {
        hasMissingFields,
        commonFields,
        additionalFields,
      };
    } catch (error) {
      console.error(
        '[H2HAdapter] Error validating required fields:',
        error instanceof Error ? error.message : error
      );
      return {
        hasMissingFields: false,
        commonFields: [],
        additionalFields: {},
      };
    }
  }

  /**
   * H2H-specific API override — uses its own service, NOT MoneyGram fallback
   */
  private async overrideH2HFieldsWithAPI(
    mtoFields: Record<string, any[]>,
    selectedMto: string,
    params: IRequiredFieldsParams
  ): Promise<Record<string, any[]>> {
    const overriddenFields: Record<string, any[]> = { ...mtoFields };

    try {
      const adapterContext = {
        country: params.countryCode.toLowerCase(),
        currency: params.currencyCode.toLowerCase(),
        deliveryOption: params.deliveryOption.toLowerCase(),
        mtoType: selectedMto,
        bankId: params.bankId,
      };
      console.log("🚀 ~ H2HAdapter ~ overrideH2HFieldsWithAPI ~ adapterContext:", adapterContext)

      const apiResponse = await this.service.getRequiredFields!(adapterContext);

      if (apiResponse && apiResponse.length > 0) {
        overriddenFields[selectedMto] = mergeFieldsBySpecificity([
          apiResponse,
          mtoFields[selectedMto],
        ]);
      }
    } catch (error) {
      console.warn(
        `[H2HAdapter] [${selectedMto}] API error (${error instanceof Error ? error.message : 'unknown'}), keeping Firestore fields`
      );
      throw error; // Rethrow to let the caller handle it
    }

    return overriddenFields;
  }

  private mapFields(
    source: Record<string, unknown> | undefined,
    mode: 'display' | 'value',
    skipKeys?: string[]
  ): Record<string, unknown> {
    const mapped: Record<string, unknown> = {};

    // Build set of keys that have _option variants with actual values (for skipping scalar equivalents)
    const keysWithOptions = new Set<string>();
    Object.keys(source || {}).forEach((key) => {
      // Only add to keysWithOptions if the _option field has a non-null/undefined value
      if (key.endsWith('_option') && (source?.[key] ?? null) != null) {
        keysWithOptions.add(key.replace(/_option$/, ''));
      }
    });

    Object.entries(source || {}).forEach(([key, value]) => {
      // Skip internal metadata keys
      if (key.endsWith('_dynamic')) return;

      const isOptionKey = key.endsWith('_option');
      let mappedKey = key;
      let shouldSkip = false;

      if (isOptionKey) {
        // For _option fields, rename to base name and process
        mappedKey = key.replace(/_option$/, '');
      } else {
        // For non-option fields, skip only if option variant exists
        if (keysWithOptions.has(key)) {
          shouldSkip = true;
        }
      }

      if (shouldSkip || skipKeys?.includes(mappedKey)) return;

      let mappedValue: unknown;
      if (typeof value === 'object' && value !== null) {
        const optionValue = value as Record<string, unknown>;
        if (mode === 'display') {
          mappedValue = findLabelValue(value);
        } else {
          mappedValue = optionValue.code ?? optionValue.value;
        }
      } else {
        mappedValue = value;
      }

      if (mappedValue != null) {
        mapped[mappedKey] = mappedValue;
      }
    });

    return mapped;
  }

  /**
   * Nest flat wallet fields into the `wallet` sub-object expected by the API.
   * Maps: beneficiaryWalletOperator → walletOperator, beneficiarymobileCountryCode → mobileCountryCode,
   *       beneficiaryWalletNumber → walletNumber.
   * Derives walletName from the operator _option display label (e.g. "Vodafone").
   * Only applies when the mapped hostToHost contains these flat wallet keys.
   */
  private nestWalletFields(
    hostToHost: Record<string, unknown>,
    rawMtoData: Record<string, unknown> | undefined
  ): Record<string, unknown> {
    const walletOperator = hostToHost.beneficiaryWalletOperator;
    const mobileCountryCode = hostToHost.beneficiarymobileCountryCode;
    const walletNumber = hostToHost.beneficiaryWalletNumber;

    if (walletOperator == null && mobileCountryCode == null && walletNumber == null) {
      return hostToHost;
    }

    const wallet: Record<string, string> = {};
    if (walletOperator != null) {
      wallet.walletOperator = String(walletOperator);
      // Extract display name from _option object (e.g. {code:"34", name:{en:"Vodafone"}})
      const operatorOption = rawMtoData?.beneficiaryWalletOperator_option as Record<string, unknown> | undefined;
      const displayName = findLabelValue(operatorOption);
      wallet.walletName = displayName || String(walletOperator);
    }
    if (mobileCountryCode != null) {
      wallet.mobileCountryCode = String(mobileCountryCode);
    }
    if (walletNumber != null) {
      wallet.walletNumber = String(walletNumber);
    }

    const {
      beneficiaryWalletOperator: _op,
      beneficiarymobileCountryCode: _cc,
      beneficiaryWalletNumber: _wn,
      ...rest
    } = hostToHost;

    return { ...rest, wallet };
  }

  /**
   * Nest flat bank fields into the `bank` sub-object expected by the API.
   * Extracts bankCode_option from raw MTO data to build {bankId, bankCode, bankNameEn}.
   * Falls back to the mapped bankCode value if _option is unavailable.
   */
  private nestBankFields(
    mapped: Record<string, unknown>,
    rawMtoData: Record<string, unknown> | undefined
  ): Record<string, unknown> {
    // Already has a nested bank object — skip
    if (mapped.bank != null) {
      return mapped;
    }

    // No bankCode field — nothing to nest
    if (mapped.bankCode == null) {
      return mapped;
    }

    const bank: Record<string, string> = {};
    const bankCodeOption = rawMtoData?.bankCode_option as Record<string, unknown> | undefined;

    if (bankCodeOption?.value && typeof bankCodeOption.value === 'object') {
      // Extract from the full bank record stored in the option's value property
      const bankRecord = bankCodeOption.value as Record<string, unknown>;
      if (bankRecord.bankId != null) { bank.bankId = String(bankRecord.bankId); }
      if (bankRecord.bankCode != null) { bank.bankCode = String(bankRecord.bankCode); }
      if (bankRecord.bankNameEn != null) { bank.bankNameEn = String(bankRecord.bankNameEn); }
    } else {
      // Fallback: use the mapped bankCode value as bankId
      bank.bankId = String(mapped.bankCode);
      bank.bankCode = String(mapped.bankCode);
    }

    const { bankCode: _bc, ...rest } = mapped;
    return { ...rest, bank };
  }

  mapBeneficiaryCreationConfirmationFields(
    beneficiaryDetails: IBeneficiaryDetails
  ): IBeneficiaryDetails {
    const { beneficiary, moneyTransferOperators } = beneficiaryDetails;
    const extracted = this.extractMTOData((moneyTransferOperators || {}) as Record<string, unknown>);
    const hostToHost = extracted?.data;
    const rest = extracted?.rest ?? moneyTransferOperators ?? {};

    const mappedBeneficiary: IBeneficiaryDetails = {
      beneficiary: this.mapFields(
        beneficiary as Record<string, unknown> | undefined,
        'display'
      ),
      moneyTransferOperators: {
        ...rest,
      },
    };

    if (!hostToHost || Object.keys(hostToHost as Record<string, unknown>).length === 0) {
      return mappedBeneficiary;
    }

    mappedBeneficiary.moneyTransferOperators!.hostToHost = this.mapFields(
      hostToHost as Record<string, unknown>,
      'display',
      ['walletFullName']
    );

    this.promoteCommonFieldsFromMTO(hostToHost as Record<string, unknown>, mappedBeneficiary);

    return mappedBeneficiary;
  }

  mapBeneficiaryCreationValidationFields(
    beneficiaryDetails: IBeneficiaryDetails
  ): IBeneficiaryDetails {
    const { beneficiary, moneyTransferOperators } = beneficiaryDetails;
    const extracted = this.extractMTOData((moneyTransferOperators || {}) as Record<string, unknown>);
    const hostToHost = extracted?.data;
    const rest = extracted?.rest ?? moneyTransferOperators ?? {};

    const mappedBeneficiary: IBeneficiaryDetails = {
      beneficiary: this.mapFields(
        beneficiary as Record<string, unknown> | undefined,
        'value'
      ),
      moneyTransferOperators: {
        ...rest,
        hostToHost: {},
      },
    };

    if (!hostToHost || Object.keys(hostToHost as Record<string, unknown>).length === 0) {
      return mappedBeneficiary;
    }

    const mappedHostToHost = this.mapFields(
      hostToHost as Record<string, unknown>,
      'value'
    );
    const deliveryOption = String(
      (beneficiary as Record<string, unknown>)?.deliveryOption
      ?? (beneficiaryDetails as Record<string, unknown>)?.deliveryOption
      ?? ''
    ).toUpperCase();

    if (deliveryOption === DeliveryOption.DIRECT_TO_ACCT) {
      mappedBeneficiary.moneyTransferOperators!.hostToHost =
        this.nestWalletFields(mappedHostToHost, hostToHost as Record<string, unknown>);
    } else { //if (deliveryOption === DeliveryOption.BANK_DEPOSIT) {
      mappedBeneficiary.moneyTransferOperators!.hostToHost =
        this.nestBankFields(mappedHostToHost, hostToHost as Record<string, unknown>);
    } 
    // else {
    //   mappedBeneficiary.moneyTransferOperators!.hostToHost = mappedHostToHost;
    // }

    this.promoteCommonFieldsFromMTO(hostToHost as Record<string, unknown>, mappedBeneficiary);

    return mappedBeneficiary;
  }

  mapBeneficiaryCreationExecutionFields(
    beneficiaryDetails: IBeneficiaryDetails
  ): IBeneficiaryDetails {
    return this.mapBeneficiaryCreationValidationFields(beneficiaryDetails);
  }

  mapBeneficiaryReplaceExecutionFields(
    originBeneficiaryDetails: IBeneficiaryDetails,
    updatedBeneficiaryDetails: IBeneficiaryDetails,
  ): IBeneficiaryDetails {
    const mapped = this.mapBeneficiaryCreationExecutionFields(updatedBeneficiaryDetails);
    const originMTO = this.extractMTOData(
      (originBeneficiaryDetails.moneyTransferOperators || {}) as Record<string, unknown>,
    );

    return {
      beneficiary: {
        ...this.stripMetadata(originBeneficiaryDetails.beneficiary ?? {}),
        ...this.stripEmpty(mapped.beneficiary ?? {}),
      },
      moneyTransferOperators: {
        hostToHost: {
          ...this.stripMetadata((originMTO?.data ?? {}) as Record<string, unknown>),
          ...this.stripEmpty((mapped.moneyTransferOperators as any)?.hostToHost ?? {}),
        },
      },
    };
  }
}
