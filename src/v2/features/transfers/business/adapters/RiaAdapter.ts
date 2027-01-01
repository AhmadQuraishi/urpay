/**
 * Ria Adapter
 *
 * Business logic layer for Ria transfers.
 * Handles transformations, validations, and business rules.
 * Delegates API calls to RiaService.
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
  MTO,
} from '../types';
import { Util } from 'urpay/utils';
import { MTOBaseAdapter } from './base/MTOBaseAdapter';
import {
  TransferOption,
  getTransferOptionConstant,
  Currency,
  getCurrencyConstant,
  TransactionRequestType,
  getTransactionRequestType,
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
import type {IConfirmationAmounts} from './base/IMTOAdapter';
import {
  DeliveryOption,
  getDeliveryOptionConstant,
} from '../constants';

/**
 * Ria Adapter
 *
 * Contains all Ria business logic.
 * Uses RiaService for API calls.
 */
export class RiaAdapter extends MTOBaseAdapter {
  constructor(service: IMTOService) {
    super(service);
  }

  mapConfirmationAmounts(
    response: Record<string, any>
  ): IConfirmationAmounts {
    return {
      transferAmount:
        response.sendOriginalAmount ??
        response.sourceAmount?.value ??
        response.sendAmt,
      fees: response.totalFees ?? response.fees ?? response.serviceCharge,
      vat: response.feesVat ?? response.vat,
      totalAmount:
        response.totalAmountToCollect ??
        response.sendAmount ??
        response.totalDebitAmount?.value ??
        response.sendAmtTotal,
      receiveAmount:
        response.targetAmount?.value ??
        response.payoutAmount ??
        response.receiveAmount ??
        response.receivedAmt,
      receiveCurrency:
        response.targetAmount?.currency ?? response.receiveCurrency,
      exchangeRate: response.urpayRate,
    };
  }

  /**
   * Check if this MTO supports promo codes
   * Ria currently does not support discounts, but may accept promo codes.
   */
  supportsPromoCode(): boolean {
    return true;
  }

  /**
   * Check if the given MTO ID matches Ria
   * Ria is responsible for recognizing its own IDs
   */
  /**
   * All known key variants for Ria.
   * Used for identification and extracting MTO data from objects.
   */
  getMTOKeys(): string[] {
    return [
      getTransferOptionConstant(TransferOption.RIA),
      'ria',
      'Ria',
      'RIA',
    ];
  }

  /**
   * Get the MTO enum value for Ria
   */
  getMTOEnum(): MTO {
    return MTO.Ria;
  }

  /**
   * Get the normalized ID string constant for Ria
   */
  getNormalizedId(): string {
    return getTransferOptionConstant(TransferOption.RIA);
  }

  /**
   * Get purpose-of-transfer options for Ria
   */
  async getPurposeOfTransferOptions(
    country?: string,
    currency?: string,
    deliveryOption?: string
  ): Promise<Array<{ value: string; labelKey: string }>> {
    return getPurposeOfTransferFromFirestore(this.getNormalizedId(), country || '');
  }

  /**
   * Get icon path for Ria (UI layer)
   */
  getIconPath(): string {
    return 'ria';
  }

  /**
   * Get translation key for Ria name (UI layer)
   */
  getMTOName(): string {
    return 'Ria.MTOs';
  }

  /**
   * Get terms and conditions URL for Ria (UI layer)
   */
  getTermsUrl(): string {
    return TermsAndConditions.GeneralTermsUrl;
    // return TermsAndConditions.RiaTermsUrl;
  }

  // ============================================
  // PRICE ESTIMATION
  // ============================================

  /**
   * Estimate price for Ria transfer
   * Business logic: Transform params, call service, transform response
   */
  async estimatePrice(
    params: Omit<IEstimatePriceParams, 'mto'>
  ): Promise<IPriceEstimateResult> {
    const apiParams = {
      receiveCountry: params.receiveCountry,
      deliveryOption: params.deliveryOption,
      receiveCurrency: params.receiveCurrency,
      sendAmount: params.sendAmount ?? undefined,
      receiveAmount: params.receiveAmount ?? undefined,
      promoCode: params.promoCode || '',
    };

    const apiResponse: any = await this.service.estimatePrice(apiParams);

    const sendAmounts = apiResponse?.sendAmounts || {};
    const receiveAmounts = apiResponse?.receiveAmounts || {};

    return {
      sendAmount:
        sendAmounts.sendAmount ??
        apiResponse.sendAmount ??
        apiResponse.sendAmountIncludeFeesAndVat ??
        0,
      sendAmountIncludeFeesAndVat:
        sendAmounts.totalAmountToCollect ??
        apiResponse.sendAmountIncludeFeesAndVat ??
        apiResponse.sendAmount ??
        0,
      receiveAmount:
        receiveAmounts.totalReceiveAmount ?? apiResponse.receiveAmount ?? 0,
      receiveAmountIncludeFeesAndVat:
        receiveAmounts.totalReceiveAmountIncludeFees ??
        apiResponse.receiveAmountIncludeFeesAndVat ??
        receiveAmounts.totalReceiveAmount ??
        apiResponse.receiveAmount ??
        0,
      exchangeRate:
        String(
          apiResponse.validExchangeRate ??
          apiResponse.exchangeRate ??
          apiResponse.rate ??
          ''
        ) || '',
      fee:
        sendAmounts.totalSendFees ??
        apiResponse.fee ??
        apiResponse.totalFees ??
        0,
      vat: apiResponse.vat ?? apiResponse.feesVat ?? 0,
      deliveryOption: params.deliveryOption || '',
      foreignCurrency:
        receiveAmounts.payoutCurrency ?? apiResponse.foreignCurrency,
      moreInfoNeeded: false,
    };
  }

  // ============================================
  // TRANSFER VALIDATION
  // ============================================

  /**
   * Get transaction type for AML/validation
   * Business logic: Ria-specific transaction type determination
   */
  getTransactionType(
    _beneficiaryDetails: IBeneficiaryDetails
  ): string | undefined {
    return getTransactionRequestType(TransactionRequestType.RIA_CASH);
  }

  /**
   * Build AML params with Ria-specific fields
   * Mirrors legacy useRiaValidateHook AML payload
   */
  buildAMLParams(baseParams: {
    transactionType: string;
    sendAmount: number;
    walletNumber: string;
    beneficiaryDetails: IBeneficiaryDetails;
    purposeOfTransfer?: string;
  }): Record<string, unknown> {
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
      },
      sanctionToken: baseParams?.beneficiaryDetails?.sanctionToken,
    };
  }

  /**
   * Execute AML check
   * Business logic: Orchestrates AML check for Ria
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
      buildAMLParams: (baseParams) => this.buildAMLParams(baseParams) as any,
    });
  }

  /**
   * Validate Ria transfer
   * Business logic: AML checks, business rules, coordinate with service
   */
  async validate(
    params: Omit<IValidateTransferParams, 'mto'>,
    amlResult: IAMLResult
  ): Promise<IValidationResult> {
    const amlError = this.checkAMLResult(amlResult);
    if (amlError) {
      return amlError;
    }

    this.setAMLToken(amlResult);

    const commonFields = this.extractCommonBeneficiaryFields(
      params.beneficiaryDetails
    );

    // Match legacy mapping: use base SAR amount for sourceAmount.value
    const sendAmount = this.parseAmount(params.sendAmount ?? 0, 0);
    const receiveAmount = this.parseAmount(params.receiveAmount ?? 0, 0);

    const apiParams: any = {
      sourceConsumerId: String(params.sourceConsumerId || ''),
      sourceWalletNumber: String(params.sourceWalletNumber || ''),
      deliveryOption: commonFields.deliveryOption,
      targetAmount: {
        value: receiveAmount,
        currency: commonFields.receiverCurrency,
      },
      sourceAmount: {
        value: sendAmount,
        currency: getCurrencyConstant(Currency.SAR),
      },
      sendAmountIncludingFees: !params.includeFeesAndVatOnSender ? true : false,
      transactionRequestType: this.getTransactionType(
        params.beneficiaryDetails
      ),
      purposeOfTransfer: String(params.purposeOfTransfer || ''),
      vCashAmount: params.vCashAmount,
      targetCountry: commonFields.countryCode,
      targetBeneficiaryId: commonFields.beneficiaryId,
      amlTransactionCheckId: amlResult.amlTransactionCheckId,
      ...(amlResult.body?.transactionScreeningRequestBody
        ? {
            transactionScreeningRequestBody:
              amlResult.body.transactionScreeningRequestBody,
          }
        : {}),
      // QuestionsAnswers can be added here when UI supports it
    };

    const apiResponse: any = await this.service.validate(apiParams);

    if (apiResponse.withError) {
      return this.handleServiceError(apiResponse, 'Ria validation failed');
    }

    this.setValidationToken(apiResponse.token);

    // Build OTP_Details to match legacy Ria behavior
    const rawBody = apiResponse.body as {
      sendOriginalAmount?: number;
      sourceAmount?: { value?: number };
      amlTransactionCheckId?: string;
      [key: string]: unknown;
    };

    const baseAmount =
      (typeof rawBody.sendOriginalAmount === 'number'
        ? rawBody.sendOriginalAmount
        : typeof rawBody.sourceAmount?.value === 'number'
          ? rawBody.sourceAmount.value
          : 0) || 0;

    const amlTransactionCheckId =
      rawBody.amlTransactionCheckId || amlResult.amlTransactionCheckId || '';

    const OTP_Details = {
      // Legacy purpose code for Ria cash transfers
      purpose: '035',
      params: {
        amlTransactionCheckId,
        AMOUNT: this.parseAmount(baseAmount, 0).toString(),
      },
    };

    return {
      success: true,
      validateResponse: apiResponse.body,
      xAmlSecurityToken: amlResult.amlSecurityToken,
      amlTransactionCheckId: amlResult.amlTransactionCheckId,
      OTP_Details,
    };
  }

  // ============================================
  // TRANSFER EXECUTION
  // ============================================

  /**
   * Execute Ria transfer
   * Business logic: Transform params, call service, transform response
   */
  async execute(
    params: Omit<IExecuteTransferParams, 'mto'>
  ): Promise<IExecutionResult> {
    const executeData =
      (params.validateResponse as { originalBody?: Record<string, unknown> })
        ?.originalBody ?? params.validateResponse;

    const apiResponse: any = await this.service.execute(executeData);

    if (apiResponse.withError) {
      return {
        success: false,
        error: apiResponse.errorCode || 'Ria execution failed',
        errorCode: apiResponse.errorCode,
      };
    }

    const existing = (params.resultData || {}) as ITransactionResultData;

    return {
      success: true,
      resultData: {
        ...existing,
        urpayReference: apiResponse.transactionReferenceId,
        transactionReferenceId: apiResponse.transactionReferenceId,
        referenceNumber:
          apiResponse.riaPinNumber ?? apiResponse.externalTransactionReference,
        estimatedDeliveryDate: apiResponse.expectedDateOfDelivery,
        transactionRequestTypeValue:
          apiResponse.transactionRequestType ||
          getTransactionRequestType(TransactionRequestType.RIA_CASH),
        ...this.mapVCashResult(apiResponse),
      },
    };
  }

  // ============================================
  // MTO SUPPORT CHECK
  // ============================================

  /**
   * Check if Ria is supported for the given beneficiary details
   */
  isSupported(): boolean {
    return Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.RIA)?.entitled ?? false;
  }

  // ============================================
  // OTP / PROMO / TRANSACTION DETAILS
  // ============================================

  mapOTPDetails(validationResult: IValidationResult): IOTPMappingResult {
    if (!validationResult.validateResponse) {
      return { OTP_Details: undefined, validateResponse: undefined };
    }

    const body = validationResult.validateResponse as Record<string, unknown>;

    const otpDetails =
      (body.OTP_Details as Record<string, unknown> | undefined) || undefined;

    return {
      OTP_Details: otpDetails,
      validateResponse: body,
    };
  }

  extractPromoCodeData(
    validationResult: IValidationResult,
    promoCode?: string,
    _isReferralCode?: boolean
  ): IPromoCodeData {
    const body =
      (validationResult.validateResponse as Record<string, unknown>) || {};

    // Ria does not expose discount details; treat promo as informational only.
    return {
      discount: 0,
      isValidPromoCode: Boolean(promoCode),
      extractedData: {
        validateResponse: body,
        resultData: {},
      },
    };
  }

  buildTransactionDetails(params: {
    beneficiaryDetails: IBeneficiaryDetails;
    resultData: ITransactionResultData | Record<string, unknown>;
    receiverName: string;
    walletName?: string;
    t: (key: string) => string;
  }): ITransactionDetails {
    const { beneficiaryDetails, resultData, receiverName, t } = params;
    const typed = resultData as ITransactionResultData;

    return {
      transactionDateAndTime: new Date().toISOString(),
      transactionRequestType: typed.transactionRequestType as
        | string
        | undefined,
      transactionRequestTypeValue: typed.transactionRequestTypeValue as
        | string
        | undefined,
      referenceNumber: typed.referenceNumber as string | undefined,
      urpayReference: typed.urpayReference as string | undefined,
      MTO: getTransferOptionConstant(TransferOption.RIA),
      transferOption: getTransferOptionConstant(TransferOption.RIA),
      deliveryOption: beneficiaryDetails?.deliveryOption,
      receivedCurrency: typed.receivedCurrency as string | undefined,
      receivedCountryISO: beneficiaryDetails?.countryCode,
      receivedAmount: typed.receivedAmt as number | undefined,
      receiver: receiverName,
      sendAmount: typed.sendAmt as number | undefined,
      service: t(
        `beneficiaries.${getTransferOptionConstant(TransferOption.RIA)}`
      ),
      status: t('Sent.Status'),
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

  mapBeneficiaryCreationConfirmationFields(
    beneficiaryDetails: IBeneficiaryDetails
  ): IBeneficiaryDetails {
    const { beneficiary, moneyTransferOperators } = beneficiaryDetails;
    const extracted = this.extractMTOData((moneyTransferOperators || {}) as Record<string, unknown>);
    const ria = extracted?.data;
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

    if (!ria || Object.keys(ria as Record<string, unknown>).length === 0) {
      return mappedBeneficiary;
    }

    mappedBeneficiary.moneyTransferOperators!.ria = this.mapFields(
      ria as Record<string, unknown>,
      'display',
      ['walletFullName']
    );

    this.promoteCommonFieldsFromMTO(ria as Record<string, unknown>, mappedBeneficiary);

    return mappedBeneficiary;
  }

  mapBeneficiaryCreationValidationFields(
    beneficiaryDetails: IBeneficiaryDetails
  ): IBeneficiaryDetails {
    const { beneficiary, moneyTransferOperators } = beneficiaryDetails;
    const extracted = this.extractMTOData((moneyTransferOperators || {}) as Record<string, unknown>);
    const ria = extracted?.data;
    const rest = extracted?.rest ?? moneyTransferOperators ?? {};

    const mappedBeneficiary: IBeneficiaryDetails = {
      beneficiary: this.mapFields(
        beneficiary as Record<string, unknown> | undefined,
        'value'
      ),
      moneyTransferOperators: {
        ...rest,
        ria: {},
      },
    };

    if (!ria || Object.keys(ria as Record<string, unknown>).length === 0) {
      return mappedBeneficiary;
    }

    mappedBeneficiary.moneyTransferOperators!.ria = this.mapFields(
      ria as Record<string, unknown>,
      'value'
    );

    this.promoteCommonFieldsFromMTO(ria as Record<string, unknown>, mappedBeneficiary);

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
        ria: {
          ...this.stripMetadata((originMTO?.data ?? {}) as Record<string, unknown>),
          ...this.stripEmpty((mapped.moneyTransferOperators as any)?.ria ?? {}),
        },
      },
    };
  }

  // ============================================
  // RIA REQUIRED FIELDS OVERRIDES
  // ============================================

  /**
   * Override getRequiredFields — for bank_deposit delegates to base (MoneyGram),
   * for cash_pickup / direct_to_acct uses Ria's own MTO identity.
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
      console.error('[RiaAdapter] Error fetching required fields:', error);
      throw error;
    }
  }

  /**
   * Override getMissingFields — uses Ria's own MTO for field value extraction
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
   * Override hasRequiredFields — delegates to Ria-specific getMissingFields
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
        '[RiaAdapter] Error validating required fields:',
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
