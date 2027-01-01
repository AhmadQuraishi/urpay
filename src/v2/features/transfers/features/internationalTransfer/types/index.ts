/**
 * UI Type exports for International Transfer module
 *
 * ⚠️ IMPORTANT: This file exports UI-specific types ONLY.
 * For business logic types, import directly from 'src/v2/features/transfers/business/types'
 *
 * Example:
 * - UI types: import {IInternationalTransferStates} from '../types'
 * - Business types: import {MTO, IBeneficiaryDetailsResponse} from 'src/v2/features/transfers/business/types'
 */

// Export screen names enum (enum is both type and value, so use regular export)
export {InternationalTransferScreenNames} from './screens';

// Export journey mode enum
export {TransferJourneyMode} from './context';

// Export UI context types
export type {
  IOTPDetails,
  IValidateResponse,
  IExecuteData,
  IResultData,
  IConfirmationDataItem,
  IInternationalTransferStates,
  IInternationalTransferProps,
  IPromoCodeContextValues,
  IPromoCodeContextMapperResult,
  IValidationContextValues,
  IValidationContextMapperResult,
  ITransactionDetailsParams,
  IOTPDetailsContext,
  IOTPMappingResult,
  ICardDataItem,
  IAmountCalculationParams,
  IAmountCalculationResult,
  IErrorHandlingResult,
} from './context';

// Export hook types
export type {IInternationalTransferContext, IBaseHookProps} from './hooks';
