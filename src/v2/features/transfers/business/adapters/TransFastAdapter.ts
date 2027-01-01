/**
 * TransFast Adapter
 *
 * Business logic layer for TransFast transfers.
 * Handles transformations, validations, and business rules.
 * Delegates API calls to TransFastService.
 */

import { Util } from 'urpay/utils';
import { TermsAndConditions } from 'src/v2/constants/termsAndConditions';
import _ from 'lodash';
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
  TransactionRequestType,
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
 * TransFast Adapter
 *
 * Contains all TransFast business logic.
 * Uses TransFastService for API calls.
 */
export class TransFastAdapter extends MTOBaseAdapter {
  constructor(service: IMTOService) {
    super(service);
  }

  mapConfirmationAmounts(
    response: Record<string, any>
  ): IConfirmationAmounts {
    return {
      transferAmount:
        response.sendOriginalAmount ?? response.sendAmount ?? response.sendAmt,
      fees: response.totalFees ?? response.fees ?? response.estimatedFee,
      vat: response.feesVat ?? response.vat,
      totalAmount:
        response.sendAmount ??
        response.totalAmountToCollect ??
        response.sendAmtTotal,
      receiveAmount:
        response.receiveAmount ??
        response.receiverAmount ??
        response.receiveAmt,
      receiveCurrency: response.receiveCurrency,
      exchangeRate: response.urpayRate,
    };
  }

  /**
   * Check if this MTO supports promo codes
   * TransFast supports promo codes
   */
  supportsPromoCode(): boolean {
    return true;
  }

  /**
   * All known key variants for TransFast.
   * Used for identification and extracting MTO data from objects.
   */
  getMTOKeys(): string[] {
    return [
      getTransferOptionConstant(TransferOption.TRANSFAST),
      'transfast',
      'Transfast',
      'TransFast',
      'TRANSFAST',
    ];
  }

  /**
   * Get the MTO enum value for TransFast
   */
  getMTOEnum(): MTO {
    return MTO.TransFast;
  }

  /**
   * Get the normalized ID string constant for TransFast
   */
  getNormalizedId(): string {
    return getTransferOptionConstant(TransferOption.TRANSFAST);
  }

  /**
   * TransFast stores 'payer' selection under different keys in the beneficiary object.
   */
  protected getFieldNameAliases(): Record<string, string[]> {
    return {
      payer: ['payerId', 'PayerId', 'PayingBranchId'],
    };
  }

  /**
   * Get purpose-of-transfer options for TransFast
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
   * TransFast is responsible for extracting its own bank name
   */
  getBankName(beneficiaryDetails: IBeneficiaryDetails): string | undefined {
    return (beneficiaryDetails.transfast as { bankName?: string })?.bankName;
  }

  /**
   * Get account number from beneficiary details
   * TransFast is responsible for extracting its own account number
   */
  getAccountNumber(
    beneficiaryDetails: IBeneficiaryDetails
  ): string | undefined {
    return (beneficiaryDetails.transfast as { accountNumber?: string })
      ?.accountNumber;
  }

  /**
   * Get icon path for TransFast (UI layer)
   */
  getIconPath(): string {
    return 'transfast';
  }

  /**
   * Get translation key for TransFast name (UI layer)
   */
  getMTOName(): string {
    return 'TRANSFAST.MTOs';
  }

  /**
   * Get terms and conditions URL for TransFast (UI layer)
   */
  getTermsUrl(): string {
    return TermsAndConditions.GeneralTermsUrl;
    // return TermsAndConditions.TransFastTermsUrl;
  }

  // ============================================
  // PRICE ESTIMATION
  // ============================================

  /**
   * Estimate price for TransFast transfer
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
    };

    // Call service (API layer)
    const apiResponse = await this.service.estimatePrice(apiParams);

    // Transform API response to business result
    return {
      withError: false,
      sendAmount: apiResponse?.sendAmounts?.sendAmount ?? 0,
      sendAmountIncludeFeesAndVat:
        apiResponse?.sendAmounts?.totalAmountToCollect ?? 0,
      receiveAmount: apiResponse?.receiveAmounts?.totalReceiveAmount ?? 0,
      receiveAmountIncludeFeesAndVat:
        apiResponse?.receiveAmounts?.totalReceiveAmountIncludeFees ?? 0,
      exchangeRate: String(apiResponse?.validExchangeRate || ''),
      fee: apiResponse?.sendAmounts?.totalSendFees || 0,
      vat: apiResponse?.vat || 0,
      deliveryOption: params.deliveryOption || '',
      foreignCurrency: apiResponse?.receiveAmounts?.payoutCurrency,
      moreInfoNeeded: false, // TransFast doesn't have beneficiaryDetails in estimate params
    };
  }

  // ============================================
  // TRANSFER VALIDATION
  // ============================================

  /**
   * Validate TransFast transfer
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

    // Transform business params to API params
    const commonFields = this.extractCommonBeneficiaryFields(
      params.beneficiaryDetails
    );

    // New business logic:
    // - If includeFeesAndVatOnSender = true: fees added to sendAmount (sender pays fees)
    // - If includeFeesAndVatOnSender = false: fees deducted from receiveAmount (receiver pays fees)
    const includeFeesAndVatOnSender = Boolean(params.includeFeesAndVatOnSender);
    const sendAmount = params.sendAmount; // SAR amount WITHOUT fees

    const sendOriginalAmount = params.sendAmount; // Same as sendAmount when fees not included

    const receiveAmount = includeFeesAndVatOnSender
      ? params.receiveAmount // WITHOUT fees (fees deducted from sender)
      : params.receiveAmountIncludeFeesAndVat; // WITH fees (fees added to receiver amount)

    const apiParams = {
      sourceConsumerId: String(params.sourceConsumerId || ''),
      sourceWalletNumber: String(params.sourceWalletNumber || ''),
      deliveryOption: commonFields.deliveryOption,
      sendAmount: this.parseAmount(sendAmount ?? 0, 0),
      sendOriginalAmount: this.parseAmount(sendOriginalAmount ?? 0, 0),
      sendAmountIncludingFees: !includeFeesAndVatOnSender,
      transactionRequestType: TransactionRequestType.PAY_TRANSFAST,
      ...this.buildCodePayload(params.code),
      purposeOfTransaction: String(params.purposeOfTransfer || ''),
      receiveCountry: commonFields.countryCode,
      beneficiaryId: commonFields.beneficiaryId,
      amlTransactionCheckId: amlResult.amlTransactionCheckId,
      remarks: params.remarks || undefined,
      receiveCurrency: commonFields.receiverCurrency,
      receiveAmount: Number(receiveAmount ?? 0),
      ...(params.isGlobalWallet ? { isGlobalWallet: true } : {}),
      vCashAmount: params.vCashAmount,
      ...(amlResult.body?.transactionScreeningRequestBody
        ? {
            transactionScreeningRequestBody:
              amlResult.body.transactionScreeningRequestBody,
          }
        : {}),
    };

    // Call service (API layer)
    const apiResponse = await this.service.validate(apiParams);

    if (apiResponse.withError) {
      return this.handleServiceError(
        apiResponse,
        'TransFast validation failed'
      );
    }

    // Set validation token in API headers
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
   * Execute TransFast transfer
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
      // Business rule: Special handling for zero amount error
      if (
        apiResponse.errorCode === 'BusinessErrTransactionSendAmountcannotbeZero'
      ) {
        return {
          withError: true,
          success: false,
          resultData: {
            ...(params.resultData || {}),
            urpayReference: apiResponse.transactionReferenceId,
            transactionReferenceId: apiResponse.transactionReferenceId,
            errorCode: apiResponse.errorCode,
          },
          error: apiResponse.errorCode,
          errorCode: apiResponse.errorCode,
        };
      }

      return {
        withError: true,
        success: false,
        error: apiResponse.errorCode || 'TransFast execution failed',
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
        referenceNumber: apiResponse.externalTransactionReference,
        estimatedDeliveryDate: apiResponse.expectedDateOfDelivery,
        transactionRequestTypeValue: apiResponse.transactionRequestType,
        ...this.mapVCashResult(apiResponse),
      },
    };
  }

  // ============================================
  // MISSING DETAILS
  // ============================================

  /**
   * Check for missing TransFast beneficiary details
   *
   * CURRENT IMPLEMENTATION:
   * - Uses beneficiaryRequiredFieldsService.hasRequiredFields() to check missing fields
   * - All field requirements come from Firestore JSON (no hardcoded logic)
   */
  // ============================================
  // MTO SUPPORT CHECK
  // ============================================

  /**
   * Check if TransFast is supported for the given beneficiary details
   */
  isSupported(): boolean {
    return Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.TRANSFAST)?.entitled ?? false;
  }

  /**
   * Get transaction type for AML check
   * Business logic: TransFast-specific transaction type determination
   */
  getTransactionType(
    beneficiaryDetails: IBeneficiaryDetails
  ): string | undefined {
    return TransactionRequestType.TRANSFAST_TRANSFER;
  }

  /**
   * Build AML params with TransFast-specific fields
   * Business logic: TransFast doesn't include firstNameMG/lastNameMG
   */
  buildAMLParams(baseParams: {
    transactionType: string;
    sendAmount: number;
    walletNumber: string;
    beneficiaryDetails: IBeneficiaryDetails;
    purposeOfTransfer?: string;
  }): Record<string, unknown> {
    // TransFast doesn't include firstNameMG/lastNameMG in AML params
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
        // TransFast doesn't include firstNameMG/lastNameMG
      },
      sanctionToken: baseParams?.beneficiaryDetails?.sanctionToken,
    };
  }

  /**
   * Execute AML check
   * Business logic: Orchestrates AML check for TransFast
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
   * TransFast-specific OTP mapping logic
   */
  mapOTPDetails(validationResult: IValidationResult): IOTPMappingResult {
    if (!validationResult.validateResponse) {
      return {
        withError: false,
        OTP_Details: undefined,
        executeData: undefined,
        validateResponse: undefined,
      };
    }

    const body = validationResult.validateResponse as Record<string, unknown>;
    const rawBody =
      (body?.originalBody as Record<string, unknown> | undefined) ?? body;

    const OTP_Details = {
      purpose: '053', // TransFast OTP purpose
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
      withError: false,
      OTP_Details,
      executeData: { ...body },
      validateResponse: body,
    };
  }

  /**
   * Extract promo code data from validation result
   * Business logic: TransFast-specific promo code data extraction
   */
  extractPromoCodeData(
    validationResult: IValidationResult,
    promoCode?: string,
    isReferralCode?: boolean
  ): IPromoCodeData {
    const body =
      (validationResult.validateResponse as Record<string, unknown>) || {};

    return {
      discount: 0, // TransFast doesn't have discount
      isValidPromoCode: true,
      extractedData: {
        validateResponse: body,
        executeData: body,
        resultData: {
          sendAmt: (body as { sendAmount?: number })?.sendAmount,
          sendAmtTotal: (body as { sendAmount?: number })?.sendAmount,
          receivedAmt: (body as { receiveAmount?: number })?.receiveAmount,
          receivedCurrency: (body as { receiveCurrency?: string })
            ?.receiveCurrency,
        },
      },
    };
  }

  /**
   * Build transaction details for success screen
   * TransFast-specific transaction details building
   */
  buildTransactionDetails(params: {
    beneficiaryDetails: IBeneficiaryDetails;
    resultData: ITransactionResultData | Record<string, unknown>;
    receiverName: string;
    walletName?: string;
    t: (key: string) => string;
  }): ITransactionDetails {
    const { beneficiaryDetails, resultData, receiverName, t } = params;
    // Note: getTransfastPayoutLocation depends on remote config and language utilities
    // It's kept as Util.Functions since it's a complex UI-related function
    const payoutLocation = Util.Functions.getTransfastPayoutLocation(
      beneficiaryDetails?.countryCode || ''
    );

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
      MTO: getTransferOptionConstant(TransferOption.TRANSFAST),
      transferOption: getTransferOptionConstant(TransferOption.TRANSFAST),
      deliveryOption: beneficiaryDetails?.deliveryOption,
      receivedCurrency: typedResultData.receivedCurrency as string | undefined,
      receivedCountryISO: beneficiaryDetails?.countryCode,
      receivedAmount: typedResultData.receivedAmt as number | undefined,
      receiver: receiverName,
      sendAmount: typedResultData.sendAmt as number | undefined,
      walletName: (beneficiaryDetails?.transfast as { PayingBranchName?: string })
        ?.PayingBranchName,
      bankName: beneficiaryDetails?.transfast?.bankName,
      service: t('IntTransfer.TransferDet.Header4'),
      payoutLocation: payoutLocation
        ? payoutLocation
        : t('InTransfer.ToTransFast.Label2'),
      status: t('Sent.Status'),
    };
  }



  private mapFields(
    source: Record<string, unknown> | undefined,
    mode: 'display' | 'value'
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

      if (shouldSkip) return;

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

  mapBeneficiaryCreationConfirmationFields(
    beneficiaryDetails: IBeneficiaryDetails
  ): IBeneficiaryDetails {
    const { beneficiary, moneyTransferOperators } = beneficiaryDetails;
    const extracted = this.extractMTOData((moneyTransferOperators || {}) as Record<string, unknown>);
    const transfast = extracted?.data;
    const rest = extracted?.rest ?? moneyTransferOperators ?? {};

    const mappedBeneficiary: IBeneficiaryDetails = {
      beneficiary: this.mapFields(
        beneficiary as Record<string, unknown> | undefined,
        'display'
      ),
      moneyTransferOperators: {
        ...rest,
        transfast: {},
      },
    };

    if (!transfast || Object.keys(transfast as Record<string, unknown>).length === 0) {
      return mappedBeneficiary;
    }

    const mapped = this.mapFields(
      transfast as Record<string, unknown>,
      'display'
    );

    Object.entries(mapped).forEach(([key, value]) => {
      if (key === 'walletFullName') {
        // Not relevant for display, only needed for API submission
        return;
      }
      if (key === 'payer' && typeof (transfast as any)?.payer_option === 'object') {
        if (beneficiary?.deliveryOption?.toLowerCase() === getDeliveryOptionConstant(DeliveryOption.DIRECT_TO_ACCT)) {
          (mappedBeneficiary.moneyTransferOperators as any).transfast = {
            PayingBranchName: ((transfast as any).payer_option as any).BranchName,
          };
        } else {
          (mappedBeneficiary.moneyTransferOperators as any).transfast[
            'payerId'
          ] = value;
        }
      } else {
        (mappedBeneficiary.moneyTransferOperators as any).transfast[key] =
          value;
      }
    });

    this.promoteCommonFieldsFromMTO(transfast as Record<string, unknown>, mappedBeneficiary);

    return mappedBeneficiary;
  }

  mapBeneficiaryCreationValidationFields(
    beneficiaryDetails: IBeneficiaryDetails
  ): IBeneficiaryDetails {
    const { beneficiary, moneyTransferOperators } = beneficiaryDetails;
    const extracted = this.extractMTOData((moneyTransferOperators || {}) as Record<string, unknown>);
    const transfast = extracted?.data;
    const rest = extracted?.rest ?? moneyTransferOperators ?? {};

    const mappedBeneficiary: IBeneficiaryDetails = {
      beneficiary: this.mapFields(
        beneficiary as Record<string, unknown> | undefined,
        'value'
      ),
      moneyTransferOperators: {
        ...rest,
        transfast: {},
      },
    };

    if (!transfast) {
      return mappedBeneficiary;
    }

    const mapped = this.mapFields(
      transfast as Record<string, unknown>,
      'value'
    );

    Object.entries(mapped).forEach(([key, value]) => {
      if (key === 'payer' && typeof (transfast as any)?.payer_option === 'object') {
        if (beneficiary?.deliveryOption?.toLowerCase() === getDeliveryOptionConstant(DeliveryOption.DIRECT_TO_ACCT)) {
          (mappedBeneficiary.moneyTransferOperators as any).transfast = {
            payerId: ((transfast as any).payer_option as any).BranchId,
            PayerId: ((transfast as any).payer_option as any).PayerId,
            PayingBranchId: ((transfast as any).payer_option as any).BranchId,
            PayingBranchName: ((transfast as any).payer_option as any).BranchName,
          };
        } else {
          (mappedBeneficiary.moneyTransferOperators as any).transfast[
            'payerId'
          ] = value;
        }
      } else {
        (mappedBeneficiary.moneyTransferOperators as any).transfast[key] =
          value;
      }
    });

    this.promoteCommonFieldsFromMTO(transfast as Record<string, unknown>, mappedBeneficiary);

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
        transfast: {
          ...this.stripMetadata((originMTO?.data ?? {}) as Record<string, unknown>),
          ...this.stripEmpty((mapped.moneyTransferOperators as any)?.transfast ?? {}),
        },
      },
    };
  }

  // ============================================
  // TRANSFAST REQUIRED FIELDS OVERRIDES
  // ============================================

  /**
   * Override getRequiredFields — for bank_deposit delegates to base (MoneyGram),
   * for cash_pickup / direct_to_acct uses TransFast's own MTO identity.
   */
  async getRequiredFields(
    params: IRequiredFieldsParams
  ): Promise<IRequiredFieldsResponse> {
    const normalizedParams = this.normalizeParams(params);
    const isBankDeposit = normalizedParams.deliveryOption === getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT);
    console.log("🚀 ~ TransFastAdapter ~ getRequiredFields ~ isBankDeposit:", isBankDeposit, getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT), normalizedParams.deliveryOption)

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
      console.error('[TransFastAdapter] Error fetching required fields:', error);
      throw error;
    }
  }



  /**
   * Override getMissingFields — uses TransFast's own MTO for field value extraction
   * except for bank_deposit which delegates to base (MoneyGram).
   */
  async getMissingFields(
    params: IRequiredFieldsParams,
    beneficiaryDetails: IBeneficiaryDetails
  ): Promise<IRequiredFieldsResponse> {
    const normalizedParams = this.normalizeParams(params);
    const isBankDeposit = normalizedParams.deliveryOption === getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT);
    console.log("🚀 ~ TransFastAdapter ~ getMissingFields ~ isBankDeposit:", isBankDeposit, getDeliveryOptionConstant(DeliveryOption.BANK_DEPOSIT), normalizedParams.deliveryOption);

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
   * Override hasRequiredFields — delegates to TransFast-specific getMissingFields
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
        '[TransFastAdapter] Error validating required fields:',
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
