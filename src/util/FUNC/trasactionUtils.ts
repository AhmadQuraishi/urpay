import { Util } from '../../util';
import { TransactionItemType } from './transactions';

export const getMoneyTransferWalletName = (
  txnData: TransactionItemType
): string => {
  if (!txnData) return '';

  const transferType =
    Util.Constants.INTERNATIONAL_WALLET_TRANSACTION_REQUEST_TYPES_WITH_OPERATOR_NAME?.[
      txnData.originalTransactionRequestType || ''
    ];

  if (!transferType) return ''; 

  const beneficiaryDetails =
    txnData.internationalTransResponse?.beneficiaryDetails ??
    txnData.beneficiaryDetails;

  if (!beneficiaryDetails) return '';

  const operatorData =
    beneficiaryDetails.moneyTransferOperators?.[transferType.operator];

  return operatorData?.[transferType.walletName] ?? '';
};
