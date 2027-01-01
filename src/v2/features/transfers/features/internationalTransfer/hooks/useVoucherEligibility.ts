/**
 * Hook for checking voucher/game eligibility and generating vouchers
 */

import {useEffect, useMemo, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {voucherService} from 'src/v2/features/transfers/business';
import {IBeneficiaryDetailsResponse} from 'src/v2/features/transfers/business/types';
import {IResultData} from '../types';

export interface IVoucherDetails {
  voucherValue?: number;
  voucherName?: string;
  gameType?: string;
  campaignId?: string;
}

export interface IUseVoucherEligibilityProps {
  beneficiaryDetails: IBeneficiaryDetailsResponse | undefined;
  transferOption: string | undefined;
  resultData: IResultData;
}

export const useVoucherEligibility = ({
  beneficiaryDetails,
  transferOption,
  resultData,
}: IUseVoucherEligibilityProps) => {
  const userWallets = useSelector(getUserWallets);
  const [voucherDetails, setVoucherDetails] = useState<IVoucherDetails>();
  const inFlightRequestKeyRef = useRef<string | null>(null);
  const processedRequestKeyRef = useRef<string | null>(null);
  const walletNumber = userWallets?.[0]?.id;
  const sendAmt = useMemo(() => Number(resultData.sendAmt || 0), [resultData.sendAmt]);
  const requestKey = useMemo(() => {
    if (
      !beneficiaryDetails ||
      !transferOption ||
      !resultData.sendAmt ||
      sendAmt <= 0 ||
      !resultData.urpayReference ||
      !walletNumber
    ) {
      return null;
    }

    return [
      resultData.urpayReference,
      transferOption,
      sendAmt,
      walletNumber,
      beneficiaryDetails.beneficiaryId || '',
      beneficiaryDetails.countryCode || '',
      beneficiaryDetails.deliveryOption || '',
    ].join('|');
  }, [
    beneficiaryDetails,
    transferOption,
    resultData.sendAmt,
    resultData.urpayReference,
    sendAmt,
    walletNumber,
  ]);

  useEffect(() => {
    if (
      !requestKey ||
      !beneficiaryDetails ||
      !transferOption ||
      !resultData.urpayReference ||
      !walletNumber
    ) {
      return;
    }

    if (
      inFlightRequestKeyRef.current === requestKey ||
      processedRequestKeyRef.current === requestKey
    ) {
      return;
    }

    let active = true;
    inFlightRequestKeyRef.current = requestKey;
    setVoucherDetails(undefined);

    (async function () {
      try {
        const details = await voucherService.checkAndGenerateVoucher({
          beneficiaryDetails,
          transferOption,
          transactionAmount: sendAmt,
          walletNumber,
          transactionId: resultData.urpayReference,
        });

        if (active && details) {
          setVoucherDetails(details);
        }
      } catch (error) {
        console.warn('Voucher eligibility workflow failed', error);
      } finally {
        if (inFlightRequestKeyRef.current === requestKey) {
          inFlightRequestKeyRef.current = null;
        }
        if (active) {
          processedRequestKeyRef.current = requestKey;
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [
    requestKey,
    beneficiaryDetails,
    transferOption,
    sendAmt,
    resultData.sendAmt,
    resultData.urpayReference,
    walletNumber,
  ]);

  return {voucherDetails};
};
