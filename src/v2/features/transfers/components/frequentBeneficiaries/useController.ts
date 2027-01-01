import { useEffect, useState, useMemo, useRef } from 'react';
import API from 'src/api';
import {beneficiaryService} from '../../business';
import {
  BENEFICIARIES_TYPE,
  TBeneficiary,
} from '../../features/beneficiaries/util/constant';
import { Util } from 'urpay/utils/index';
import AppContext from 'urpay/utils/AppContext';

type FrequentBeneficiary = {
  beneficiaryId?: string;
  id?: string;
  fullName?: string;
  nickName?: string;
  firstName?: string;
  lastName?: string;
  iban?: string;
  mobile?: string;
  partyId?: string;
  accountNumber?: string;
  deliveryOption?: string;
  bankName?: string;
  bankCode?: string;
  bank?: {
    bankCode?: string;
    name?: string;
  };
  isLocal?: boolean;
  type?: string;
  isUrpay?: boolean;
  isURPay?: boolean;
  otherWalletNameEn?: string;
  status?: string;
  globalWalletMto?:string
};

interface UseControllerProps {
  activeFilter?: TBeneficiary;
}

const useController = ({ activeFilter }: UseControllerProps = {}) => {
  const [frequentBeneficiaries, setFrequentBeneficiaries] = useState<
    FrequentBeneficiary[]
  >(AppContext.get('frequentBeneficiaries') || []);
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const fetchFrequentBeneficiaries = async () => {
      try {
        setLoading(true);
        const response =
          await beneficiaryService.getFrequentBeneficiaries();

        if (response?.withError) {
          setFrequentBeneficiaries([]);
          return;
        }

        const beneficiaries = response.body?.beneficiaries || [];
        const wallets = (response.body?.wallets || []).map((v: any) => ({
          ...v,
          isUrpay: true,
          isURPay: true,
        }));

        // Filter out inactive and pending beneficiaries for local transfers in transfer dashboard
        const activeBeneficiaries = beneficiaries.filter((beneficiary: any) => {
          const isLocalBeneficiary =
            beneficiary.isLocal ||
            beneficiary.type === BENEFICIARIES_TYPE.LOCAL_BANK;

          // For local beneficiaries in transfer dashboard, only include ACTIVE (exclude PENDING and INACTIVE)
          if (isLocalBeneficiary) {
            return beneficiary.status === 'ACTIVE';
          }

          // For non-local beneficiaries, include all
          return true;
        });

        const combined = [...activeBeneficiaries, ...wallets].slice(0, 10);
        setFrequentBeneficiaries(combined);
        AppContext.put('frequentBeneficiaries', combined);
      } catch (error) {
        console.error('Error fetching frequent beneficiaries:', error);
        setFrequentBeneficiaries([]);
      } finally {
        setLoading(false);
      }
    };

    if (frequentBeneficiaries.length === 0) {
      fetchFrequentBeneficiaries();
    }
  }, []);

  const filteredBeneficiaries = useMemo(() => {
    if (!activeFilter) {
      return frequentBeneficiaries;
    }

    return frequentBeneficiaries.filter((item) => {
      switch (activeFilter) {
        case BENEFICIARIES_TYPE.CONTACT:
          return item.isUrpay || item.isURPay;

        case BENEFICIARIES_TYPE.LOCAL_BANK:
          return (
            !item.isUrpay &&
            !item.isURPay &&
            (item.isLocal || item.type === BENEFICIARIES_TYPE.LOCAL_BANK) &&
            item.status === 'ACTIVE'
          );

        case BENEFICIARIES_TYPE.INTERNATIONAL:
          return (
            !item.isUrpay &&
            !item.isURPay &&
            (item.type === BENEFICIARIES_TYPE.INTERNATIONAL || !item.isLocal)
          );
        case BENEFICIARIES_TYPE.GLOBAL_WALLET:
          return (
            !item.isUrpay &&
            !item.isURPay &&
            item.globalWalletMto 
          );

        default:
          return true;
      }
    });
  }, [frequentBeneficiaries, activeFilter]);

  return {
    filteredBeneficiaries,
    loading,
  };
};

export default useController;
