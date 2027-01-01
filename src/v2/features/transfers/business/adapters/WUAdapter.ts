/**
 * Western Union Adapter
 *
 * Business logic layer for Western Union transfers.
 * Handles transformations, validations, and business rules.
 * Delegates API calls to WUService.
 */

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
  IPromoCodeData,
} from '../types';
import { Util } from 'urpay/utils';
import { MTOBaseAdapter } from './base/MTOBaseAdapter';
import { MTO } from '../types';
import {
  TransferOption,
  getTransferOptionConstant,
  Currency,
  getCurrencyConstant,
  OTPPurpose,
  getOTPPurposeConstant,
  DeliveryOption,
  getDeliveryOptionConstant,
  TransactionRequestType,
  getWUTransactionRequestType,
} from '../constants';
import { IMTOService } from '../services/mto';
import { IAMLCheckParams } from '../services/mto/base/MTOBaseService';
import { findLabelValue } from '../utils/displayLabel';
import { getPurposeOfTransferFromFirestore } from '../firestore';
import type { IRequiredFieldsParams } from '../services/types';
import type { BeneficiaryField, IRequiredFieldsResponse } from '../../api/BeneficiaryRequiredFields.types';
import { getBeneficiaryFieldsFromFirestore } from '../firestore';
import type {IConfirmationAmounts} from './base/IMTOAdapter';
/**
 * Western Union Adapter
 *
 * Contains all WU business logic.
 * Uses WUService for API calls.
 */
export class WUAdapter extends MTOBaseAdapter {
  constructor(service: IMTOService) {
    super(service);
  }

  mapConfirmationAmounts(
    response: Record<string, any>
  ): IConfirmationAmounts {
    return {
      transferAmount:
        response.sendOriginalAmount ?? response.sendAmt ?? response.sendAmount,
      fees: response.totalFees ?? response.fees ?? response.fee,
      vat: response.feesVat ?? response.vat,
      totalAmount:
        response.sendAmount ??
        response.totalAmount ??
        response.sendAmtTotal,
      receiveAmount:
        response.receiveAmount ??
        response.payoutAmount ??
        response.receiveAmt,
      receiveCurrency: response.receiveCurrency,
      exchangeRate: response.urpayRate,
    };
  }

  /**
   * All known key variants for Western Union.
   * Used for identification and extracting MTO data from objects.
   */
  getMTOKeys(): string[] {
    return [
      getTransferOptionConstant(TransferOption.WU),
      'WU',
      'westernUnion',
      'WesternUnion',
      'Western Union',
      'WESTERNUNION',
    ];
  }

  /**
   * Get the MTO enum value for Western Union
   */
  getMTOEnum(): MTO {
    return MTO.WesternUnion;
  }

  /**
   * Get the normalized ID string constant for Western Union
   */
  getNormalizedId(): string {
    return getTransferOptionConstant(TransferOption.WU);
  }

  /**
   * Get purpose-of-transfer options for Western Union
   * Overrides base implementation to apply Yemen country restrictions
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
   * Western Union is responsible for extracting its own bank name
   */
  getBankName(beneficiaryDetails: IBeneficiaryDetails): string | undefined {
    return (beneficiaryDetails.westernUnion as { bankName?: string })?.bankName;
  }

  /**
   * Get account number from beneficiary details
   * Western Union is responsible for extracting its own account number
   */
  getAccountNumber(
    beneficiaryDetails: IBeneficiaryDetails
  ): string | undefined {
    return (beneficiaryDetails.westernUnion as { accountNumber?: string })
      ?.accountNumber;
  }

  /**
   * Get icon path for Western Union (UI layer)
   */
  getIconPath(): string {
    return 'WU';
  }

  /**
   * Get translation key for Western Union name (UI layer)
   */
  getMTOName(): string {
    return 'WesternUnion.MTOs';
  }

  /**
   * Get terms and conditions URL for Western Union (UI layer)
   */
  getTermsUrl(): string {
    return TermsAndConditions.GeneralTermsUrl;
    // return TermsAndConditions.WesternUnionTermsUrl;
  }

  // ============================================
  // PRICE ESTIMATION
  // ============================================

  /**
   * Estimate price for Western Union transfer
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
      sendAmount: params.sendAmount ?? undefined,
      receiveAmount: params.receiveAmount ?? undefined,
      promoCode: params.promoCode || '',
      transactionRequestType: params.transactionRequestType ?? undefined,
      sourceWalletNumber: params.sourceWalletNumber ?? undefined,
      beneficiaryId: params.beneficiaryId ?? undefined,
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
        (apiResponse?.receiveAmounts as any)?.totalReceiveAmountIncludeFees ??
        0,
      exchangeRate: String(
        apiResponse?.estimatedExchangeRate ?? apiResponse?.exchangeRate ?? ''
      ),
      fee: apiResponse?.sendAmounts?.totalSendFees ?? apiResponse?.fee ?? 0,
      vat: apiResponse?.vat ?? 0,
      deliveryOption: params.deliveryOption || '',
      foreignCurrency:
        (apiResponse?.receiveAmounts?.payoutCurrency as string | undefined) ??
        (apiResponse?.foreignCurrency as string | undefined),
    };
  }

  // ============================================
  // TRANSFER VALIDATION
  // ============================================

  /**
   * Validate Western Union transfer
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

    if (amlResult.amlTransactionCheckStatus !== 'Passed') {
      return {
        success: false,
        error: 'AML_NOT_PASSED',
        errorCode: 'AML_NOT_PASSED',
      };
    }

    // Set AML security token in API headers
    this.setAMLToken(amlResult);

    // Business rule: Get WU transaction type
    const wuTransactionType = params.isGlobalWallet
      ? TransactionRequestType.WU_WALLET_TRANSFER
      : this.getTransactionType(params.beneficiaryDetails);

    if (!wuTransactionType) {
      return {
        success: false,
        error: 'INVALID_DELIVERY_OPTION',
        errorCode: 'INVALID_DELIVERY_OPTION',
      };
    }

    // Transform business params to API params
    const includeFeesAndVatOnSender = Boolean(params.includeFeesAndVatOnSender);

    const commonFields = this.extractCommonBeneficiaryFields(
      params.beneficiaryDetails
    );

    const sendAmount = params.sendAmount; // WITHOUT fees

    const receiveAmount = includeFeesAndVatOnSender
      ? params.receiveAmount // WITHOUT fees (fees deducted from sender)
      : params.receiveAmountIncludeFeesAndVat; // WITH fees (fees deducted from receiver amount)

    const apiParams = {
      sendCurrency: 'SAR',
      beneficiaryId: commonFields.beneficiaryId,
      sourceWalletNumber: String(params.sourceWalletNumber || ''),
      sourceConsumerId: String(params.sourceConsumerId || ''),
      deliveryOption: commonFields.deliveryOption,
      sendAmount: this.parseAmount(sendAmount ?? 0, 0),
      transactionRequestType: wuTransactionType,
      receiveCountry: commonFields.countryCode,
      receiveCurrency: commonFields.receiverCurrency,
      purposeOfTransaction: String(params.purposeOfTransfer || ''),
      amlTransactionCheckId: amlResult.amlTransactionCheckId,
      sendAmountIncludingFees: !includeFeesAndVatOnSender,
      // Backend expects explicit receiveAmount
      receiveAmount: Number(receiveAmount ?? 0),
      receiverPurposeOfTransfer:
        params.beneficiaryDetails?.westernUnion?.receiverPurposeOfTransfer,
      ...this.buildCodePayload(params.code),
      ...(params.isGlobalWallet ? { isGlobalWallet: true } : {}),
      vCashAmount: params.vCashAmount,
      ...(amlResult.body?.transactionScreeningRequestBody
        ? {
            transactionScreeningRequestBody:
              amlResult.body.transactionScreeningRequestBody,
          }
        : {}),
    };

    const apiResponse = await this.service.validate(apiParams);

    if (apiResponse.withError) {
      return this.handleServiceError(
        apiResponse,
        'Western Union validation failed'
      );
    }

    // Set validation token in API headers
    this.setValidationToken(apiResponse.token);

    // Transform API response to business result
    return {
      success: true,
      validateResponse: {
        ...apiResponse.body,
        amlTransactionCheckId: amlResult.amlTransactionCheckId,
      },
      xAmlSecurityToken: amlResult.amlSecurityToken,
      amlTransactionCheckId: amlResult.amlTransactionCheckId,
      OTP_Details: apiResponse.body?.OTP_Details,
    };
  }

  // ============================================
  // TRANSFER EXECUTION
  // ============================================

  /**
   * Execute Western Union transfer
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
        success: false,
        error: apiResponse.errorCode || 'Western Union execution failed',
        errorCode: apiResponse.errorCode,
      };
    }

    // Transform API response to business result
    // Map WU execute response fields:
    // - sendAmount (total including fees) -> sendAmtTotal
    // - sendOriginalAmount (base amount) -> sendAmt
    // - receiveAmount -> receivedAmt
    // - totalFees -> fees
    // - feesVat -> vat
    const existingResultData = (params.resultData || {}) as Record<
      string,
      unknown
    >;
    return {
      success: true,
      resultData: {
        ...existingResultData,
        referenceNumber: apiResponse.externalTransactionReference,
        urpayReference: apiResponse.transactionReferenceId,
        transactionReferenceId: apiResponse.transactionReferenceId,
        errorCode: apiResponse.errorCode,
        transactionRequestTypeValue: apiResponse.transactionRequestType,
        // Map amount fields from execute response
        sendAmt:
          apiResponse.sendOriginalAmount ??
          (existingResultData.sendAmt as number | undefined),
        sendAmtTotal:
          apiResponse.sendAmount ??
          (existingResultData.sendAmtTotal as number | undefined),
        receivedAmt:
          apiResponse.receiveAmount ??
          (existingResultData.receivedAmt as number | undefined),
        receivedCurrency:
          apiResponse.receiveCurrency ??
          (existingResultData.receivedCurrency as string | undefined),
        fees:
          apiResponse.totalFees ??
          (existingResultData.fees as number | undefined),
        vat:
          apiResponse.feesVat ?? (existingResultData.vat as number | undefined),
        ...this.mapVCashResult(apiResponse),
      },
    };
  }

  // ============================================
  // MISSING DETAILS
  // ============================================

  /**
   * Check for missing Western Union beneficiary details
   *
   * CURRENT IMPLEMENTATION:
   * - Uses beneficiaryRequiredFieldsService.hasRequiredFields() to check missing fields
   * - All field requirements come from Firestore JSON (no hardcoded logic)
   */
  // ============================================
  // MTO SUPPORT CHECK
  // ============================================

  /**
   * Check if Western Union is supported for the given beneficiary details
   */
  isSupported(): boolean {
    return Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.WESTERNUNION)?.entitled ?? false;
  }

  /**
   * Get transaction type for AML check
   * Business logic: WU-specific transaction type determination
   */
  getTransactionType(
    beneficiaryDetails: IBeneficiaryDetails
  ): string | undefined {
    return getWUTransactionRequestType(beneficiaryDetails?.deliveryOption);
  }

  /**
   * Build AML params with WU-specific fields
   * Business logic: WU doesn't include firstNameMG/lastNameMG
   */
  buildAMLParams(baseParams: {
    transactionType: string;
    sendAmount: number;
    walletNumber: string;
    beneficiaryDetails: IBeneficiaryDetails;
    purposeOfTransfer?: string;
  }): Record<string, unknown> {
    // WU doesn't include firstNameMG/lastNameMG in AML params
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
        // WU doesn't include firstNameMG/lastNameMG
      },
      sanctionToken: baseParams?.beneficiaryDetails?.sanctionToken,
    };
  }

  /**
   * Execute AML check
   * Business logic: Orchestrates AML check for Western Union
   */
  async executeAMLCheck(params: {
    sendAmount: number;
    walletNumber: string;
    beneficiaryDetails: IBeneficiaryDetails;
    purposeOfTransfer?: string;
    amlExtraData?: Record<string, unknown>;
  }): Promise<any> {
    // AML does not use `isGlobalWallet` — same transaction type resolution as normal international.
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
       {  ...amlParams, amlExtraData: params.amlExtraData    } as unknown as IAMLCheckParams
      );
    }

    throw new Error('AML check not supported');
  }

  /**
   * Map validation result to OTP_Details
   * Western Union-specific OTP mapping logic
   */
  mapOTPDetails(validationResult: IValidationResult): IOTPMappingResult {
    if (!validationResult.validateResponse) {
      return { OTP_Details: undefined, validateResponse: undefined };
    }

    const body = validationResult.validateResponse as Record<string, unknown>;
    const rawBody =
      (body?.originalBody as Record<string, unknown> | undefined) ?? body;

    const OTP_Details = {
      purpose: getOTPPurposeConstant(
        OTPPurpose.INTERNATIONAL_BENEFICIARY_TRANSFER
      ),
      params: {
        amlTransactionCheckId: body?.amlTransactionCheckId || '',
        AMOUNT: this.parseAmount(
          typeof rawBody?.sendAmount === 'number'
            ? rawBody.sendAmount
            : undefined,
          0
        ).toString(),
      },
    };

    return {
      OTP_Details,
      validateResponse: body,
      // deliveryOption should be extracted from validation result or handled in UI layer
    };
  }

  /**
   * Build transaction details for success screen
   * Western Union-specific transaction details building
   */
  buildTransactionDetails(params: {
    beneficiaryDetails: IBeneficiaryDetails;
    resultData: ITransactionResultData | Record<string, unknown>;
    receiverName: string;
    walletName?: string;
    t: (key: string) => string;
  }): ITransactionDetails {
    const { beneficiaryDetails, resultData, receiverName, t } = params;

    const typedResultData = resultData as ITransactionResultData;
    return {
      transactionDateAndTime: new Date().toISOString(),
      transactionRequestType: typedResultData.transactionRequestType as
        | string
        | undefined,
      transactionRequestTypeValue:
        typedResultData.transactionRequestTypeValue as string | undefined,
      referenceNumber: typedResultData.referenceNumber as string | undefined,
      urpayReference: typedResultData.urpayReference as string | undefined,
      MTO: getTransferOptionConstant(TransferOption.WU),
      transferOption: getTransferOptionConstant(TransferOption.WU),
      deliveryOption: beneficiaryDetails?.deliveryOption,
      receivedCurrency: typedResultData.receivedCurrency as string | undefined,
      receivedCountryISO: beneficiaryDetails?.countryCode,
      receivedAmount: typedResultData.receivedAmt as number | undefined,
      receiver: receiverName,
      sendAmount: typedResultData.sendAmt as number | undefined,
      service: t('IntTransfer.Providers.Header3'),
      walletName:
        beneficiaryDetails?.westernUnion?.walletFullName ||
        beneficiaryDetails?.westernUnion?.walletName,
      bankName: beneficiaryDetails?.westernUnion?.bankName,
      status: t('Sent.Status'),
    };
  }

  /**
   * Extract promo code data from validation result
   * Business logic: Western Union-specific promo code data extraction
   */
  extractPromoCodeData(
    validationResult: IValidationResult,
    promoCode?: string,
    isReferralCode?: boolean
  ): IPromoCodeData {
    const body =
      (validationResult.validateResponse as Record<string, unknown>) || {};

    return {
      discount: 0,
      isValidPromoCode: true,
      extractedData: {
        validateResponse: body,
        resultData: {},
      },
    };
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

  /** send_to_wallet raw field names -> normalized westernUnion field names */
  private static readonly WALLET_TRANSFER_FIELD_MAP: Record<string, string> = {
    serviceProviderCode: 'walletName',
    countryCode: 'mobileCountryCode',
    phoneNumber: 'walletAccountNumber',
    purposeOfTransaction: 'receiverPurposeOfTransfer',
  };

  /**
   * Rename raw wallet fields to their normalized equivalents when delivery option is wallet transfer.
   */
  private applyWalletTransferFieldMapping(
    westernUnion: Record<string, unknown>,
    deliveryOption?: string
  ): Record<string, unknown> {
    const isWalletTransfer =
      [getDeliveryOptionConstant(DeliveryOption.WALLET_TRANSFER), getDeliveryOptionConstant(DeliveryOption.DIRECT_TO_ACCT)].includes(
        (deliveryOption || '').toLowerCase()
      );

    if (!isWalletTransfer) {
      return westernUnion;
    }

    const mapped = { ...westernUnion };
    Object.entries(WUAdapter.WALLET_TRANSFER_FIELD_MAP).forEach(([from, to]) => {
      if (mapped[from] !== undefined) {
        mapped[to] = mapped[from];
        delete mapped[from];
      }
    });

    return mapped;
  }

  mapBeneficiaryCreationConfirmationFields(
    beneficiaryDetails: IBeneficiaryDetails
  ): IBeneficiaryDetails {
    const { beneficiary, moneyTransferOperators } = beneficiaryDetails;
    const extracted = this.extractMTOData((moneyTransferOperators || {}) as Record<string, unknown>);
    const westernUnion = extracted?.data;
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

    if (!westernUnion || Object.keys(westernUnion).length === 0) {
      return mappedBeneficiary;
    }

    mappedBeneficiary.moneyTransferOperators!.westernUnion = this.mapFields(
      westernUnion,
      'display',
      ['walletFullName']
    );

    this.promoteCommonFieldsFromMTO(westernUnion as Record<string, unknown>, mappedBeneficiary);

    return mappedBeneficiary;
  }

  mapBeneficiaryCreationValidationFields(
    beneficiaryDetails: IBeneficiaryDetails
  ): IBeneficiaryDetails {
    console.log("🚀 ~ WUAdapter ~ mapBeneficiaryCreationValidationFields ~ beneficiaryDetails:", beneficiaryDetails)
    const { beneficiary, moneyTransferOperators } = beneficiaryDetails;
    const extracted = this.extractMTOData((moneyTransferOperators || {}) as Record<string, unknown>);
    const westernUnion = extracted?.data;
    const rest = extracted?.rest ?? moneyTransferOperators ?? {};

    const mappedBeneficiary: IBeneficiaryDetails = {
      beneficiary: this.mapFields(
        beneficiary as Record<string, unknown> | undefined,
        'value'
      ),
      moneyTransferOperators: {
        ...rest,
        westernUnion: {},
      },
    };

    if (!westernUnion || Object.keys(westernUnion).length === 0) {
      return mappedBeneficiary;
    }

    mappedBeneficiary.moneyTransferOperators!.westernUnion = this.applyWalletTransferFieldMapping(
      this.mapFields(westernUnion, 'value'),
      beneficiaryDetails?.beneficiary?.deliveryOption ?? beneficiaryDetails?.deliveryOption
    );

    this.promoteCommonFieldsFromMTO(westernUnion as Record<string, unknown>, mappedBeneficiary);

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
    // Rename origin raw fields too, so stale pre-rename keys don't survive the merge
    const originWesternUnion = this.applyWalletTransferFieldMapping(
      (originMTO?.data ?? {}) as Record<string, unknown>,
      updatedBeneficiaryDetails?.beneficiary?.deliveryOption ?? updatedBeneficiaryDetails?.deliveryOption
    );

    return {
      beneficiary: {
        ...this.stripMetadata(originBeneficiaryDetails.beneficiary ?? {}),
        ...this.stripEmpty(mapped.beneficiary ?? {}),
      },
      moneyTransferOperators: {
        westernUnion: {
          ...this.stripMetadata(originWesternUnion),
          ...this.stripEmpty((mapped.moneyTransferOperators as any)?.westernUnion ?? {}),
        },
      },
    };
  }

  // ============================================
  // WU REQUIRED FIELDS OVERRIDES
  // ============================================

  /**
   * Required-fields config still uses the raw wallet field names, but stored beneficiary
   * data has been renamed via applyWalletTransferFieldMapping — alias them so missing-fields
   * checks find the renamed values instead of reporting them as missing.
   */
  protected getFieldNameAliases(): Record<string, string[]> {
    return Object.fromEntries(
      Object.entries(WUAdapter.WALLET_TRANSFER_FIELD_MAP).map(([from, to]) => [from, [to]])
    );
  }

  /**
   * Override getRequiredFields — for bank_deposit delegates to base (MoneyGram),
   * for cash_pickup / direct_to_acct uses WU's own MTO identity.
   */
  async getRequiredFields(
    params: IRequiredFieldsParams
  ): Promise<IRequiredFieldsResponse> {
    const normalizedParams = this.normalizeParams(params);
    const isBankDeposit = normalizedParams.deliveryOption === getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT);

    if (isBankDeposit) {
      return super.getRequiredFields(params);
    }

    try {
      if (!this.areParamsValid(params)) {
        return { commonFields: [], additionalFields: {} };
      }

      const selectedMto = this.getNormalizedId();

      const { commonFields, mtoFields } = await getBeneficiaryFieldsFromFirestore({
        ...normalizedParams,
        mto: selectedMto,
      });

      let additionalFields: Record<string, any[]> = {};

      if (normalizedParams.deliveryOption === getDeliveryOptionConstant(DeliveryOption.DIRECT_TO_ACCT)) {
        additionalFields = await this.overrideMTOFieldsWithAPI(
          mtoFields,
          selectedMto,
          params
        );
      } else {
        additionalFields = mtoFields;
      }

      return { commonFields, additionalFields };
    } catch (error) {
      console.error('[WUAdapter] Error fetching required fields:', error);
      throw error;
    }
  }

  /**
   * Override getMissingFields — uses WU's own MTO for field value extraction
   * except for bank_deposit which delegates to base (MoneyGram).
   */
  async getMissingFields(
    params: IRequiredFieldsParams,
    beneficiaryDetails: IBeneficiaryDetails
  ): Promise<IRequiredFieldsResponse> {
    const normalizedParams = this.normalizeParams(params);
    const isBankDeposit = normalizedParams.deliveryOption === getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT);

    if (isBankDeposit) {
      return super.getMissingFields(params, beneficiaryDetails);
    }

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
   * Override hasRequiredFields — delegates to WU-specific getMissingFields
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
        '[WUAdapter] Error validating required fields:',
        error instanceof Error ? error.message : error
      );
      return {
        hasMissingFields: false,
        commonFields: [],
        additionalFields: {},
      };
    }
  }
}
