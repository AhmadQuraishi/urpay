/**
 * Transfer Orchestration Utilities (UI Layer)
 *
 * Orchestrates the transfer validation and execution pipeline.
 * Moved from TransferOrchestrator to UI layer (utils).
 *
 * This handles:
 * - Missing details checks (optional, can be skipped)
 * - AML checks
 * - MTO validation
 * - Transfer execution
 * - Price estimation
 *
 * Note: Balance checks are handled in proceedToValidation.ts before calling validateTransfer
 */

import {
  ITransferRequest,
  ITransferValidationResult,
  ITransferExecutionResult,
  IPriceEstimateRequest,
  IPriceEstimateResponse,
} from 'src/v2/features/transfers/business/types';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';
import {TRANSFER_ERROR_CODES} from '../constants';
import {
  isFeeChangeError,
  isDOBRequiredError,
} from 'src/v2/features/transfers/business/utils/errorCodes';

/**
 * Estimate price for a single transfer
 * UI layer orchestration - calls adapter directly
 */
export async function estimatePrice(
  request: IPriceEstimateRequest
): Promise<IPriceEstimateResponse> {
  try {
    const mto = mtoFactory.mapMtoConstantToEnum(request.mtoId);
    if (!mto) {
      return {
        success: false,
        errorCode: TRANSFER_ERROR_CODES.INVALID_PROVIDER,
        errorMessage: 'Invalid MTO',
      };
    }

    // Build estimate params
    const estimateParams = {
      receiveCountry: request.beneficiaryDetails.countryCode || '',
      deliveryOption: request.beneficiaryDetails.deliveryOption || '',
      receiveCurrency: request.beneficiaryDetails.receiverCurrency || '',
      sendAmount: request.fromSAR ? request.amount : undefined,
      receiveAmount: request.fromSAR ? undefined : request.amount,
      walletNumber: request.walletNumber,
      beneficiaryId: request.beneficiaryDetails.beneficiaryId,
    };

    // Use adapter to estimate price
    const adapter = mtoFactory.getAdapter(request.mtoId);
    const result = await adapter.estimatePrice(estimateParams);

    return {
      success: true,
      data: {
        exchangeRate: parseFloat(result.exchangeRate || '0'),
        fee: result.fee,
        vat: result.vat,
        sendAmount: result.sendAmount,
        sendAmountIncludeFeesAndVat: result.sendAmountIncludeFeesAndVat,
        receiveAmount: result.receiveAmount,
        receiveAmountIncludeFeesAndVat: result.receiveAmountIncludeFeesAndVat,
      },
    };
  } catch (error: unknown) {
    const errorCode =
      error && typeof error === 'object' && 'errorCode' in error
        ? (error as {errorCode?: string}).errorCode
        : undefined;
    const errorMessage =
      error && typeof error === 'object' && 'message' in error
        ? (error as {message?: string}).message
        : undefined;
    return {
      success: false,
      errorCode: errorCode || TRANSFER_ERROR_CODES.ESTIMATE_FAILED,
      errorMessage: errorMessage || 'Price estimation failed',
    };
  }
}

/**
 * Validate transfer (handles AML check + MTO validation)
 * UI layer orchestration - coordinates multiple adapter calls
 *
 * Flow:
 * 1. Validate MTO ID
 * 2. Check missing beneficiary details (optional, can be skipped)
 * 3. Execute AML check
 * 4. Execute MTO-specific validation
 * 5. Return validation result
 *
 * Note:
 * - Balance check is done in proceedToValidation.ts before calling this function
 * - Missing details check can be skipped if already done (e.g., in PurposeOfTransfer screen)
 */
export async function validateTransfer(
  request: ITransferRequest,
  options?: { skipMissingDetailsCheck?: boolean }
): Promise<ITransferValidationResult> {
  try {
    // 1. Validate MTO ID

    const mto = mtoFactory.mapMtoConstantToEnum(request.mtoId);
    if (!mto) {
      return {
        success: false,
        errorCode: 'INVALID_PROVIDER',
        errorMessage: 'Invalid MTO selected',
      };
    }

    // 2. Check missing details (unless skipped)
    if (!options?.skipMissingDetailsCheck) {
      const beneficiaryDetailsForCheck:any = {
        ...(request.beneficiaryDetails || {}),
        beneficiaryId:
          request.beneficiaryId ||
          request.beneficiaryDetails?.beneficiaryId ||
          '',
      };

      const {hasMissingFields} =
        await mtoFactory.getAdapter(request.mtoId).hasRequiredFields(
          {
            countryCode: beneficiaryDetailsForCheck.countryCode || '',
            currencyCode: beneficiaryDetailsForCheck.receiverCurrency || '',
            deliveryOption: beneficiaryDetailsForCheck.deliveryOption || '',
          },
          beneficiaryDetailsForCheck,
        );

      if (hasMissingFields) {
        return {
          success: false,
          errorCode: 'MISSING_DETAILS',
          errorMessage: 'Missing beneficiary details',
        };
      }
    }

    // 3. Execute AML check
    const beneficiaryIdForAML =
      (request.beneficiaryId && request.beneficiaryId.trim() !== ''
        ? request.beneficiaryId
        : request.beneficiaryDetails?.beneficiaryId) || '';
    const beneficiaryDetailsForAML = {
      ...(request.beneficiaryDetails || {}),
      beneficiaryId: beneficiaryIdForAML,
    };

    const adapter = mtoFactory.getAdapter(request.mtoId);
    if (!adapter.executeAMLCheck) {
      return {
        success: false,
        errorCode: 'AML_CHECK_NOT_SUPPORTED',
        errorMessage: 'AML check not supported for this MTO',
      };
    }

    // AML check should always use base amount (without fees)
    const amlResult = await adapter.executeAMLCheck({
      sendAmount: request.sendAmount || request.amount,
      walletNumber: request.sourceWalletNumber || '',
      beneficiaryDetails: beneficiaryDetailsForAML,
      purposeOfTransfer: request.purposeOfTransfer,
      amlExtraData: request.amlExtraData,
    });

    if (amlResult.withError) {
      return {
        success: false,
        errorCode: amlResult.errorCode || 'AML_CHECK_FAILED',
        errorMessage: amlResult.errorCode || 'AML check failed',
      };
    }

    const validationResult = await adapter.validate(
      {
        beneficiaryDetails: beneficiaryDetailsForAML,
        amount: request.sendAmountIncludeFeesAndVat || request.amount,
        includeFeesAndVatOnSender: request.includeFeesAndVatOnSender,
        fromSAR: request.fromSAR,
        purposeOfTransfer: request.purposeOfTransfer,
        sendAmount: request.sendAmount,
        sendAmountIncludeFeesAndVat: request.sendAmountIncludeFeesAndVat,
        receiveAmount: request.receiveAmount,
        receiveAmountIncludeFeesAndVat: request.receiveAmountIncludeFeesAndVat,
        sourceWalletNumber: request.sourceWalletNumber || '',
        sourceConsumerId: request.sourceConsumerId || '',
        senderOccupation: request.senderOccupation,
        // Adapters read params.code and re-derive referral vs promo from it
        ...(request.promoCode || request.referralCode
          ? {code: request.promoCode || request.referralCode}
          : {}),
        ...(request.isGlobalWallet ? {isGlobalWallet: true} : {}),
        vCashAmount: request.vCashAmount,
      },
      amlResult
    );

    if (!validationResult.success) {
      const requiresFeeChangeModal = isFeeChangeError(
        validationResult.errorCode
      );
      const requiresDOB = isDOBRequiredError(validationResult.errorCode);

      return {
        success: false,
        errorCode: validationResult.errorCode,
        errorMessage: validationResult.error || 'Validation failed',
        error: validationResult.error || 'Validation failed',
        requiresFeeChangeModal,
        requiresDOB,
      };
    }

    // 5. Map OTP_Details using adapter (if available)
    // Adapters should always provide mapOTPDetails to build OTP_Details from validation response
    // This ensures OTP_Details is always set correctly, even if API response doesn't include it directly
    let mappedOTPDetails = validationResult.OTP_Details;
    if (adapter.mapOTPDetails && validationResult.validateResponse) {
      try {
        const otpMappingResult = adapter.mapOTPDetails(validationResult);
        // Prefer mapped OTP_Details (built from response) over direct API response
        if (otpMappingResult.OTP_Details) {
          mappedOTPDetails = otpMappingResult.OTP_Details;
        }
      } catch (error) {
        console.warn('Failed to map OTP_Details:', error);
        // Fall back to original OTP_Details if mapping fails
      }
    }

    // Ensure OTP_Details is set - log warning if still missing
    if (!mappedOTPDetails) {
      console.warn(
        '⚠️ OTP_Details is missing after validation - adapter may need to implement mapOTPDetails',
        {
          mtoId: request.mtoId,
          hasMapOTPDetails: !!adapter.mapOTPDetails,
          hasValidateResponse: !!validationResult.validateResponse,
        }
      );
    }

    // 6. Return validation result
    return {
      success: true,
      amlTransactionCheckId: validationResult.amlTransactionCheckId,
      xAmlSecurityToken: validationResult.xAmlSecurityToken,
      validateResponse: validationResult.validateResponse,
      OTP_Details: mappedOTPDetails,
      mappedOTPDetails, // Also include mapped version for context mapping
    };
  } catch (error: unknown) {
    const errorCode =
      error && typeof error === 'object' && 'errorCode' in error
        ? (error as {errorCode?: string}).errorCode
        : undefined;
    const errorMessage =
      error && typeof error === 'object' && 'message' in error
        ? (error as {message?: string}).message
        : undefined;
    return {
      success: false,
      errorCode: errorCode || TRANSFER_ERROR_CODES.UNKNOWN_ERROR,
      errorMessage: errorMessage || 'An unexpected error occurred',
    };
  }
}

/**
 * Execute transfer
 * UI layer orchestration - calls adapter directly
 */
export async function executeTransfer(
  mtoId: string,
  validateResponse: Record<string, unknown>,
  otpCode: string = '',
  resultData?: Record<string, unknown>
): Promise<ITransferExecutionResult> {
  try {
    const mto = mtoFactory.mapMtoConstantToEnum(mtoId);
    if (!mto) {
      return {
        success: false,
        errorCode: TRANSFER_ERROR_CODES.INVALID_PROVIDER,
        errorMessage: 'Invalid MTO',
      };
    }

    // Use adapter to execute transfer
    const adapter = mtoFactory.getAdapter(mtoId);
    const result = await adapter.execute({
      validateResponse,
      otpCode,
      resultData,
    });

    if (!result.success) {
      return {
        success: false,
        errorCode: result.errorCode,
        errorMessage: result.error || 'Transfer execution failed',
        error: result.error || 'Transfer execution failed',
      };
    }

    return {
      success: true,
      resultData: result.resultData,
    };
  } catch (error: unknown) {
    const errorCode =
      error && typeof error === 'object' && 'errorCode' in error
        ? (error as {errorCode?: string}).errorCode
        : undefined;
    const errorMessage =
      error && typeof error === 'object' && 'message' in error
        ? (error as {message?: string}).message
        : undefined;
    return {
      success: false,
      errorCode: errorCode || TRANSFER_ERROR_CODES.UNKNOWN_ERROR,
      errorMessage: errorMessage || 'An unexpected error occurred',
    };
  }
}

/**
 * Validate promo/referral code
 * Re-validates the transfer with the promo code
 */
export async function validatePromoCode(
  request: ITransferRequest
): Promise<ITransferValidationResult> {
  return validateTransfer(request);
}
