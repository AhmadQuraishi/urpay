/**
 * Unified Error Handler for International Transfer
 *
 * Provides consistent error handling across all hooks and components
 */

import {Dispatch} from 'react';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  isFeeChangeError,
  isDOBRequiredError,
  requiresEnterAmountScreen,
} from 'src/v2/features/transfers/business/utils/errorCodes';
import {
  ITransferValidationResult,
  ITransferExecutionResult,
} from 'src/v2/features/transfers/business/types';
import {TRANSFER_ERROR_CODES} from '../constants';
import {InternationalTransferScreenNames} from '../types';
import type {IErrorHandlingResult} from '../types';

/**
 * Handle transfer validation errors
 */
export function handleValidationError(
  dispatch: Dispatch<any>,
  validationResult: ITransferValidationResult,
  context?: {
    setValues?: (values: Record<string, unknown>) => void;
    openRemainingBalanceModal?: () => void;
    openTFPRIModal?: () => void;
  }
): IErrorHandlingResult {
  if (validationResult.success) {
    return {handled: false};
  }

  const errorCode =
    validationResult.errorCode ||
    validationResult.error ||
    TRANSFER_ERROR_CODES.UNKNOWN_ERROR;

  // Check for fee change modal
  if (isFeeChangeError(errorCode)) {
    context?.setValues?.({
      errorCode,
      showFeeChangeModal: true,
    });
    return {
      handled: true,
      shouldShowFeeChangeModal: true,
    };
  }

  // Check for DOB required
  if (isDOBRequiredError(errorCode)) {
    context?.setValues?.({
      errorCode,
    });
    return {
      handled: true,
      shouldShowDOBModal: true,
    };
  }

  // Check for insufficient balance
  if (
    errorCode === API.CONSTANTS.ERRORS.INSUFFICIENT_BALANCE ||
    errorCode === TRANSFER_ERROR_CODES.INSUFFICIENT_BALANCE
  ) {
    context?.openRemainingBalanceModal?.();
    return {
      handled: true,
      shouldOpenRemainingBalanceModal: true,
    };
  }

  // Check for PRI TF limit (TransFast)
  if (errorCode === API.CONSTANTS.ERRORS.PRI_TF_LIMIT) {
    context?.openTFPRIModal?.();
    return {
      handled: true,
      shouldOpenTFPRIModal: true,
    };
  }

  // Default: show toast
  dispatch(SetToast(API.getErrorMessage(errorCode), 'danger'));

  return {handled: true};
}

/**
 * Handle transfer execution errors
 */
export function handleExecutionError(
  dispatch: Dispatch<any>,
  executeResult: ITransferExecutionResult,
  context?: {
    setValues?: (values: Record<string, unknown>) => void;
    goToScreen?: (screen: string) => void;
    popTo?: (screen:string) => void;
  }
): IErrorHandlingResult {
  if (executeResult.success) {
    return {handled: false};
  }

  const errorCode =
    executeResult.errorCode ||
    executeResult.error ||
    TRANSFER_ERROR_CODES.UNKNOWN_ERROR;

  // Show error toast
  dispatch(SetToast(API.getErrorMessage(errorCode), 'danger'));

  if (
    errorCode === TRANSFER_ERROR_CODES.TRANSACTION_CANNOT_BE_COMPLETED
  ) {
    context?.popTo?.(InternationalTransferScreenNames.PURPOSE_OF_TRANSFER);
    return { handled: true };
  }

  // Check for special navigation cases
  if (requiresEnterAmountScreen(errorCode)) {
    context?.goToScreen?.('ENTER_AMOUNT');
    return {
      handled: true,
      shouldNavigateToEnterAmount: true,
    };
  }

  // Check for zero amount error
  if (
    errorCode ===
    TRANSFER_ERROR_CODES.BUSINESS_ERR_TRANSACTION_SEND_AMOUNT_CANNOT_BE_ZERO
  ) {
    const resultData = executeResult.resultData || {};
    context?.setValues?.({
      resultData: {
        ...resultData,
        errorCode,
      },
    });
    context?.goToScreen?.('TRANSFER_FEE');
    return {
      handled: true,
      shouldNavigateToTransferFee: true,
    };
  }

  return {handled: true};
}

/**
 * Handle generic API errors
 */
export function handleApiError(
  dispatch: Dispatch<any>,
  error: {errorCode?: string; message?: string} | unknown,
  context?: {
    openRemainingBalanceModal?: () => void;
    openTFPRIModal?: () => void;
  }
): IErrorHandlingResult {
  const errorObj = error as {errorCode?: string; message?: string};
  const errorCode =
    errorObj?.errorCode ||
    errorObj?.message ||
    TRANSFER_ERROR_CODES.UNKNOWN_ERROR;

  // Check for insufficient balance
  if (
    errorCode === API.CONSTANTS.ERRORS.INSUFFICIENT_BALANCE ||
    errorCode === 'INSUFFICIENT_BALANCE'
  ) {
    context?.openRemainingBalanceModal?.();
    return {
      handled: true,
      shouldOpenRemainingBalanceModal: true,
    };
  }

  // Check for PRI TF limit (TransFast)
  if (errorCode === API.CONSTANTS.ERRORS.PRI_TF_LIMIT) {
    context?.openTFPRIModal?.();
    return {
      handled: true,
      shouldOpenTFPRIModal: true,
    };
  }

  // Default: show toast
  dispatch(SetToast(API.getErrorMessage(errorCode, error as any), 'danger'));

  return {handled: true};
}
