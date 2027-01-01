import {useCallback} from 'react';
import {useInternationalTransferContext} from '../../context/useInternationalTransferContext';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {useSelector} from 'react-redux';
import {useMTOsWithEstimates} from '../../hooks/useMTOsWithEstimates';
import {IInternationalTransferContext} from '../../types';

interface IMTOMeta {
  exchangeRate?: string | number;
  fee?: number;
  MTOFees?: number;
  vat?: number;
  sarAmount?: number;
  sarAmountIncludeFees?: number;
  foreignAmount?: number;
  foreignAmountIncludeFees?: number;
  iconPath?: string;
  iconName?: string;
  status?: string;
  cashbackEligible?: boolean;
}

interface IMTO {
  id: string;
  name: string;
  status?: string;
  meta?: IMTOMeta;
  loading:boolean;
}

export interface IMTOsController {
  mtos: IMTO[];
  selectedMtoId: string | null;
  onSelectMTO: (id: string) => void;
  refreshMTO: (id: string) => Promise<void>;
  context: IInternationalTransferContext;
}

export const useMTOsController = (): IMTOsController => {
  const context = useInternationalTransferContext();
  const userWallets = useSelector(getUserWallets);

  // Extract context values
  const fromSARValue = context?.states?.fromSAR ?? true;
  const selectedMtoId = context?.states?.selectedMtoId ?? null;
  const setValues = context?.setValues;

  // Fetch and manage MTOs with estimates (all in one hook)
  // All routing values (beneficiary, country, currency, deliveryOption, amount, fromSAR, wallet) are read inside the hook
  const {mtos, refreshMTO, loading} = useMTOsWithEstimates();

  // Handle MTO selection
  const onSelectMTO = useCallback(
    (id: string) => {
      // Find MTO by ID - the id comes from option.value which is mto.id
      const mto = mtos.find((m) => m.id === id);
      if (!mto) return;

      // Always set mto, even if meta is not loaded yet
      // This ensures the MTO is selected in context immediately
      setValues?.({
        selectedMtoId: mto.id,
        purposeOfTransfer: undefined, // Reset purpose when MTO changes
      });

      // If MTO has meta (price estimate loaded), set full details
      if (mto.meta && mto.meta.exchangeRate) {
        const meta = mto.meta;
        // Store full transfer details like old implementation
        const transferDetails = {
          exchangeRate: meta.exchangeRate,
          fees: meta.fee || meta.MTOFees || 0,
          vat: meta.vat || 0,
          sendAmount: meta.sendAmount || 0,
          sendAmountIncludeFeesAndVat: meta.sendAmountIncludeFeesAndVat || 0,
          receiveAmount: meta.receiveAmount || 0,
          receiveAmountIncludeFeesAndVat:
            meta.receiveAmountIncludeFeesAndVat || 0,
        };
        setValues?.({
          selectedMTO: {
            MTOName: mto.name,
            MTOFees:
              ((meta.fee || meta.MTOFees || 0) + (meta.vat || 0)) *
              (fromSARValue ? 1 : Number(meta.exchangeRate) || 1),
            exchangeRate: meta.exchangeRate,
            sendAmount: meta.sendAmount || 0,
            sendAmountIncludeFeesAndVat: meta.sendAmountIncludeFeesAndVat || 0,
            receiveAmount: meta.receiveAmount || 0,
            receiveAmountIncludeFeesAndVat:
              meta.receiveAmountIncludeFeesAndVat || 0,
          },
          ...transferDetails,
        });
      }
    },
    [setValues, mtos, fromSARValue]
  );

  return {
    mtos,
    selectedMtoId,
    onSelectMTO,
    refreshMTO,
    context,
    loading
  };
};
