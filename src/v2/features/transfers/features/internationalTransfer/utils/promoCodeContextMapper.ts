/**
 * Promo Code Context Mapper (UI Layer)
 *
 * Transforms business-layer promo code data into React context values.
 * This is UI/context logic - MTO-specific data extraction is handled by adapters.
 */

import {IValidationResult} from 'src/v2/features/transfers/business/types';
import {IPromoCodeContextValues, IPromoCodeContextMapperResult} from '../types';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';

/**
 * Map validation result to promo code context values
 * Uses adapter's extractPromoCodeData for business logic, then transforms to context format
 */
export function mapPromoCodeContextValues(
  validationResult: IValidationResult,
  mtoId: string,
  promoCode?: string,
  isReferralCode?: boolean,
  existingOTP_Details?: {purpose: string; params: Record<string, string>}
): IPromoCodeContextMapperResult {
  const adapter = mtoFactory.getAdapter(mtoId);

  // Extract promo code data using adapter (business logic)
  const promoCodeData = adapter.extractPromoCodeData(
    validationResult,
    promoCode,
    isReferralCode
  );

  // Transform extracted data to context format (UI logic)
  // Preserve existing OTP_Details if adapter doesn't extract it (e.g., WU, TransFast, H2H)
  const OTP_Details = promoCodeData.extractedData.OTP_Details
    ? {
        purpose: String(
          promoCodeData.extractedData.OTP_Details.purpose || ''
        ),
        params: (promoCodeData.extractedData.OTP_Details.params ||
          {}) as Record<string, string>,
      }
    : existingOTP_Details;

  const contextValues: IPromoCodeContextValues = {
    validateResponse: promoCodeData.extractedData.validateResponse,
    resultData: promoCodeData.extractedData.resultData || {},
    OTP_Details,
    executeData: promoCodeData.extractedData.executeData,
    transferParameters: promoCodeData.extractedData.transferParameters,
  };

  return {
    contextValues,
    discount: promoCodeData.discount,
    isValidPromoCode: promoCodeData.isValidPromoCode,
    headers: promoCodeData.headers,
  };
}
