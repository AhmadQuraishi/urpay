/**
 * Constants for share transaction hooks
 */

import {Util} from 'src/util';
import {
  TransferOption,
  TransactionRequestType,
  getTransferOptionConstant,
  getTransactionRequestType,
} from 'src/v2/features/transfers/business/constants';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';

/**
 * Message map keys for different MTOs and delivery options
 */
export const SHARE_TEXT_MESSAGE_MAPS = {
  WU: {
    WILL_CALL: 'InTransfer.WUShareText.Des1',
    BANK_DEPOSIT: 'IntTransfer.NewShare.Message3',
    DIRECT_TO_ACCT: 'IntTransfer.NewShare.Message1',
  },
  H2H: {
    BANK_DEPOSIT: 'IntTransfer.NewShare.Message3',
    WILL_CALL: 'IntTransfer.NewShare.Message2',
    DIRECT_TO_ACCT: 'IntTransfer.NewShare.Message1',
  },
  TRANSFAST: {
    BANK_DEPOSIT: 'IntTransfer.NewShare.Message3',
    WILL_CALL: 'IntTransfer.NewShare.Message2',
    DIRECT_TO_ACCT: 'IntTransfer.NewShare.Message1',
  },
  MONEYGRAM: {
    BANK_DEPOSIT: 'IntTransfer.NewShare.Message5',
    WILL_CALL: 'IntTransfer.NewShare.Message6',
    DIRECT_TO_ACCT: 'IntTransfer.NewShare.Message4',
  },
  RIA: {
    CASH_PICKUP: 'InTransfer.RiaShareText.Des2',
    WILL_CALL: 'InTransfer.RiaShareText.Des2',
    BANK_DEPOSIT: 'InTransfer.RiaShareText.Des2',
    DIRECT_TO_ACCT: 'InTransfer.RiaShareText.Des2',
  },
} as const;

/**
 * Transfer type constants
 */
export const TRANSFER_TYPES = {
  INTERNATIONAL: 'INTERNATIONAL',
  WORKER_SALARY_TRANSFER:
    Util.Constants.TRANSACTION_REQUEST_TYPES.WORKER_SALARY_TRANSFER,
} as const;

/**
 * MTO logo name mapping
 */
const MTO_LOGO_MAP: Record<string, string> = {
  [getTransferOptionConstant(TransferOption.MONEYGRAM)]: 'MoneyGram',
  [getTransferOptionConstant(TransferOption.TRANSFAST)]: 'transfast',
  [getTransferOptionConstant(TransferOption.WU)]: 'WU',
  [getTransferOptionConstant(TransferOption.RIA)]: 'ria',
  MoneyGram: 'MoneyGram',
  Moneygram: 'MoneyGram',
  moneygram: 'MoneyGram',
  MONEYGRAM: 'MoneyGram',
  RIA: 'ria',
  Ria: 'ria',
  ria: 'ria',
};

/**
 * Get MTO logo name using business module
 */
export const getMTOLogoName = (
  mtoId: string | undefined
): string | undefined => {
  if (!mtoId) return 'H2H';

  try {
    const adapter = mtoFactory.getAdapter(mtoId);
    const mtoName = adapter.getMTOName?.() || adapter.getNormalizedId();
    return MTO_LOGO_MAP[mtoName] || MTO_LOGO_MAP[mtoId] || 'H2H';
  } catch {
    // Fallback to static mapping if adapter not found
    return MTO_LOGO_MAP[mtoId] || 'H2H';
  }
};
