/**
 * Hook for executing transfer after OTP validation
 */

import {useCallback, useState} from 'react';
import {useDispatch} from 'react-redux';
import {
  InternationalTransferScreenNames,
  IInternationalTransferContext,
} from '../types';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';
import {handleExecutionError} from '../utils/errorHandler';
import {TRANSFER_ERROR_CODES} from '../constants';
import {removeLastKeyCache} from 'src/api/utils/cacheData';
import { StackActions, useNavigation } from '@react-navigation/core';

export interface IUseTransferExecutionProps {
  context: IInternationalTransferContext;
}

export const useTransferExecution = ({context}: IUseTransferExecutionProps) => {
  const dispatch = useDispatch();
  const [executing, setExecuting] = useState(false);
  const navigation = useNavigation();
  const executeTransfer = useCallback(
    async (mtoId: string) => {
      // Prevent double execution
      if (executing) {
        console.warn(
          '⚠️ Transfer execution already in progress, skipping duplicate call'
        );
        return;
      }

      const transferOption = context?.states?.selectedMtoId;
      const validateResponse = context?.states?.validateResponse;
      const resultData = context?.states?.resultData || {};

      if (!transferOption || !validateResponse) {
        return;
      }

      try {
        setExecuting(true);
        // Use mtoFactory to get adapter and execute transfer
        const adapter = mtoFactory.getAdapter(mtoId);
        const executeResult = await adapter.execute({
          validateResponse,
          otpCode: '', // OTP is already validated by ScreenWithOTP template
          resultData,
        });

        if (!executeResult.success) {
          // Use unified error handler
          const errorHandling = handleExecutionError(dispatch, executeResult, {
            setValues: context?.setValues,
            goToScreen: (screen: string) => {
              context?.goToScreen?.(screen as InternationalTransferScreenNames);
            },
            popTo: (screen: string) => {
              navigation.dispatch(StackActions.popTo(screen as InternationalTransferScreenNames))
            },
          });

          if (errorHandling.shouldNavigateToEnterAmount) {
            context?.goToScreen?.(
              InternationalTransferScreenNames.ENTER_AMOUNT
            );
          } else if (errorHandling.shouldNavigateToTransferFee) {
            // Error handler already set values and navigated
          }
          return;
        }

        removeLastKeyCache();

        // Success - update context and navigate
        context?.setValues?.({
          resultData: {
            ...resultData,
            ...executeResult.resultData,
          },
        });
        context?.goToScreen?.(
          InternationalTransferScreenNames.SUCCESS,
          {screenNameSuffix: transferOption}
        );
      } catch (e: unknown) {
        const errorCode =
          e && typeof e === 'object' && 'errorCode' in e
            ? (e as {errorCode?: string}).errorCode
            : undefined;
        const errorMessage =
          e && typeof e === 'object' && 'message' in e
            ? (e as {message?: string}).message
            : e && typeof e === 'object' && 'error' in e
              ? (e as {error?: string}).error
              : undefined;
        const errorHandling = handleExecutionError(
          dispatch,
          {
            success: false,
            errorCode,
            error: errorMessage,
          },
          {
            goToScreen: (screen: string) => {
              context?.goToScreen?.(screen as InternationalTransferScreenNames);
            },
          }
        );

        if (errorHandling.shouldNavigateToEnterAmount) {
          context?.goToScreen?.(InternationalTransferScreenNames.ENTER_AMOUNT);
        }
      } finally {
        setExecuting(false);
      }
    },
    [context, dispatch, executing]
  );

  return {executeTransfer, executing};
};
