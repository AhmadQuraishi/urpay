import AppContext from 'src/util/AppContext';
import {Util} from 'urpay/utils';

export const TRANSFER_TYPES = {
  LOCAL: 'LOCAL',
  WALLET_TO_WALLET: 'WALLET_TO_WALLET',
  INTERNATIONAL: 'INTERNATIONAL',
  GLOBAL_WALLET: 'GLOBAL_WALLET',
} as const;

type TransferType = (typeof TRANSFER_TYPES)[keyof typeof TRANSFER_TYPES];

type PurposeOfTransferMap = {
  [key in TransferType]?: Record<string, string>;
};

const getAll = (): PurposeOfTransferMap => {
  return (
    AppContext.get(
      Util.Constants.ASYNC_STORAGE_KEYS.PURPOSE_OF_TRANSFER_LAST_USED,
      true
    ) ?? {}
  );
};

export const getPurposeOfTransfer = (
  transferType: TransferType,
  beneficiaryId: string | undefined
): string | undefined => {
  if (!beneficiaryId) {
    return undefined;
  }

  return getAll()?.[transferType]?.[beneficiaryId];
};

export const savePurposeOfTransfer = (
  transferType: TransferType,
  beneficiaryId: string | undefined,
  purpose: string | undefined
): void => {
  if (!beneficiaryId || !purpose) {
    return;
  }
  const saved = getAll();
  AppContext.put(
    Util.Constants.ASYNC_STORAGE_KEYS.PURPOSE_OF_TRANSFER_LAST_USED,
    {
      ...saved,
      [transferType]: {
        ...(saved[transferType] ?? {}),
        [beneficiaryId]: purpose,
      },
    },
    true
  );
};
