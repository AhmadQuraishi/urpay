import {useCallback, useEffect} from 'react';
import AppContext from 'urpay/utils/AppContext';
import {Util} from 'urpay/utils';

export const TRANSFER_TYPES = {
  LOCAL: 'LOCAL',
  WALLET_TO_WALLET: 'WALLET_TO_WALLET',
  INTERNATIONAL: 'INTERNATIONAL',
} as const;

type TransferType = (typeof TRANSFER_TYPES)[keyof typeof TRANSFER_TYPES];

type PurposeOfTransferMap = {
  [key in TransferType]?: Record<string, string>;
};

const KEY = Util.Constants.ASYNC_STORAGE_KEYS.PURPOSE_OF_TRANSFER_LAST_USED;

interface UseGetLastPurposeOfTransferParams {
  transferType: TransferType;
  beneficiaryId: string | undefined;
  purpose: string | undefined;
  onPrefill: (purpose: string) => void;
  mtoId?: string;
}

export function useGetLastPurposeOfTransfer({
  transferType,
  beneficiaryId,
  purpose,
  onPrefill,
  mtoId,
}: UseGetLastPurposeOfTransferParams) {
  const getAll = useCallback((): PurposeOfTransferMap => {
    return AppContext.get(KEY, true) ?? {};
  }, []);

  const buildStorageKey = useCallback(
    (id: string) => (mtoId ? `${id}:${mtoId}` : id),
    [mtoId]
  );

  const getPurposeOfTransfer = useCallback((): string | undefined => {
    if (!beneficiaryId) {
      return undefined;
    }
    return getAll()?.[transferType]?.[buildStorageKey(beneficiaryId)];
  }, [beneficiaryId, transferType, getAll, buildStorageKey]);

  const savePurposeOfTransfer = useCallback(
    (finalPurpose: string | undefined) => {
      if (!beneficiaryId || !finalPurpose) {
        return;
      }
      const saved = getAll();
      AppContext.put(
        KEY,
        {
          ...saved,
          [transferType]: {
            ...(saved[transferType] ?? {}),
            [buildStorageKey(beneficiaryId)]: finalPurpose,
          },
        },
        true
      );
    },
    [beneficiaryId, transferType, getAll, buildStorageKey]
  );

  useEffect(() => {
    if (purpose || !beneficiaryId) {
      return;
    }
    const savedPurpose = getPurposeOfTransfer();
    if (savedPurpose) {
      onPrefill(savedPurpose);
    }
  }, [transferType, beneficiaryId, mtoId]);

  return savePurposeOfTransfer;
}
