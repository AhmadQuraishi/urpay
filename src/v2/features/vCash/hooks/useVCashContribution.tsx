import React, { useCallback, useEffect, useRef, useState } from 'react';
import VCashContribution from '../components/vCashContribution';
import VCashOverviewProvider from '../components/vCashOverviewProvider';
import VCashConfirmationModal, {
  type VCashConfirmationModalRef,
} from '../components/vCashConfirmationModal';
import type { VCashServiceIDType } from '../types';
import VCashUtils from '../utils';

export const useVCashContribution = (
  feature: VCashServiceIDType,
  disabled = false,
  mtoId?: string
) => {
  const [amount, setAmount] = useState<number>();
  const pendingAmount = useRef<number | undefined>(undefined);
  const confirmationModalRef = useRef<VCashConfirmationModalRef>(null);
  const serviceEnabled = VCashUtils.IsServiceEnabled(feature, mtoId);

  useEffect(() => {
    if (!serviceEnabled) {
      pendingAmount.current = undefined;
      setAmount(undefined);
    }
  }, [serviceEnabled]);

  const onValueChange = useCallback((value: boolean, vCashAmount: number) => {
    if (value) {
      pendingAmount.current = vCashAmount;
      confirmationModalRef.current?.open();
    } else {
      pendingAmount.current = undefined;
      setAmount(undefined);
    }
  }, []);

  const onConfirm = useCallback(() => {
    if (pendingAmount.current !== undefined) {
      setAmount(pendingAmount.current);
      pendingAmount.current = undefined;
    }
    confirmationModalRef.current?.close();
  }, []);

  const onCancel = useCallback(() => {
    pendingAmount.current = undefined;
  }, []);

  const isApplied = amount !== undefined;

  if (!VCashUtils.IsEntitled() || !serviceEnabled) {
    return { amount: undefined, isApplied: false, content: null };
  }

  return {
    amount,
    isApplied,
    content: (
      <VCashOverviewProvider>
        <VCashContribution
          feature={feature}
          value={isApplied}
          onValueChange={onValueChange}
          disabled={disabled}
          mtoId={mtoId}
        />
        <VCashConfirmationModal
          ref={confirmationModalRef}
          onConfirm={onConfirm}
          onCancel={onCancel}
        />
      </VCashOverviewProvider>
    ),
  };
};
