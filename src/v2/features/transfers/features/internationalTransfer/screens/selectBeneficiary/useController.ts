// @ts-nocheck
import { useCallback, useEffect, useState } from 'react';
import { DeviceEventEmitter } from 'react-native';
import { TransferJourneyMode } from '../../types';
import { useDispatch } from 'react-redux';
import API from 'urpay/api';
import { beneficiaryService } from 'src/v2/features/transfers/business';
import { SetToast } from 'urpay/redux/redux.actions';
import {
  ISectionListRequest,
  ISectionListResponse,
} from 'src/v2/components/organisms/screenSectionList';
import { useInternationalTransferContext } from '../../context/useInternationalTransferContext';
import { BENEFICIARIES_TYPE } from 'src/v2/features/transfers/features/beneficiaries/util/constant';
import { BeneficiaryUtils } from 'src/v2/features/transfers/features/beneficiaries/util/functions';
import { INTERNATIONAL_BENEFICIARY_CHANGE_EVENT } from 'src/v2/features/transfers/constants';

export interface IBeneficiaryListItem {
  beneficiaryId: string;
  accountHolderName?: string;
  nickName?: string;
  countryCode?: string;
  status?: string;
  firstName?: string;
  lastName?: string;
  mobile?: string;
  iban?: string;
  deliveryOption?: string;
  receiverCurrency?: string;
  isURPay?: boolean;
  id?: string | number;
}

export const useController = () => {
  const dispatch = useDispatch();
  const context = useInternationalTransferContext();
  const walletName = context?.states?.walletName;
  const isGlobalWalletFlow =
    context?.states?.journeyMode === TransferJourneyMode.GLOBAL_WALLET;
  const globalWallet = context?.states?.globalWallet;
  const [version, setVersion] = useState('');

  useEffect(() => {
    const subscription = DeviceEventEmitter.addListener(
      INTERNATIONAL_BENEFICIARY_CHANGE_EVENT,
      () => {
        setVersion(new Date().toISOString());
      }
    );

    return () => {
      subscription.remove();
    };
  }, []);

  const fetchData = useCallback(
    async (
      request?: ISectionListRequest
    ): Promise<ISectionListResponse<IBeneficiaryListItem>> => {
      try {
        const limit = 100;//request?.pagination?.limit ?? 20;
        const offset = request?.pagination?.offset ?? 0;
        
        // Use consolidated fields from context to filter beneficiaries
        const countryCode = context?.states?.receiverCountry?.countryCode;
        const deliveryOption = context?.states?.deliveryOption;
        const receiverCurrency =
          context?.states?.receiverCurrency?.currencyIso3Code;
        const selectedMTO = context?.states?.selectedMTO?.MTOName?.toLowerCase?.()


        const payload: any = {
          limit,
          offset,
          type: BENEFICIARIES_TYPE.INTERNATIONAL,
        };

        if (countryCode) {
          payload.countryCodeList = [countryCode];
        }
        if (deliveryOption) {
          payload.deliveryOptionList = [deliveryOption];
        }
        if (receiverCurrency) {
          payload.receiverCurrencyList = [receiverCurrency];
        }

        if (isGlobalWalletFlow) {
          payload.isGlobalWallet = isGlobalWalletFlow;
          payload.walletName = globalWallet?.walletName;
        } else {
          payload.status = 'ACTIVE';
        }

        const response = await beneficiaryService.getBeneficiaries(payload);

        if (response.withError === true) {
          const errorMessage = API.getErrorMessage(
            response.errorCode,
            response
          );
          dispatch(SetToast(errorMessage, 'danger'));
          return { data: [], pagination: { total: 0 } };
        }

        const list = response.body?.beneficiariesList.filter(beneficiary => {
          return deliveryOption === "WILL_CALL" || !selectedMTO || beneficiary.moneyTransferOperators.toLowerCase().includes(selectedMTO)
        }) || [];


        let mapped: IBeneficiaryListItem[] = list.map((ben: any) => ({
          beneficiaryId: ben.beneficiaryId,
          id: ben.beneficiaryId || ben.id,
          accountHolderName: ben.accountHolderName,
          nickName: ben.nickName,
          countryCode: ben.countryCode,
          status: ben.status,
          firstName: ben.firstName,
          lastName: ben.lastName,
          mobile: ben.mobile,
          iban: ben.iban,
          deliveryOption: ben.deliveryOption,
          receiverCurrency: ben.receiverCurrency,
          isURPay: ben.isURPay,
        }));

        // Apply client-side search filtering if search term is provided
        const searchTerm = request?.search?.trim().toLowerCase();
        if (searchTerm) {
          mapped = mapped.filter((ben) => {
            const accountHolderName =
              ben.accountHolderName?.toLowerCase() || '';
            const nickName = ben.nickName?.toLowerCase() || '';
            const firstName = ben.firstName?.toLowerCase() || '';
            const lastName = ben.lastName?.toLowerCase() || '';
            const mobile = ben.mobile?.toLowerCase() || '';
            const iban = ben.iban?.toLowerCase() || '';

            return (
              accountHolderName.includes(searchTerm) ||
              nickName.includes(searchTerm) ||
              firstName.includes(searchTerm) ||
              lastName.includes(searchTerm) ||
              mobile.includes(searchTerm) ||
              iban.includes(searchTerm)
            );
          });
        }

        const total = searchTerm
          ? mapped.length
          : response.body?.count ?? mapped.length;

        return {
          data: mapped,
          pagination: null,
        };
      } catch (error: any) {
        console.error('Error fetching beneficiaries:', error);
        const errorMessage = API.getErrorMessage(
          error?.errorCode || 'UNKNOWN_ERROR',
          error
        );
        dispatch(SetToast(errorMessage, 'danger'));
        return { data: [], pagination: { total: 0 } };
      }
    },
    [dispatch, context, isGlobalWalletFlow,globalWallet ]
  );

  const selectBeneficiary = useCallback(
    async (
      beneficiary: IBeneficiaryListItem,
      options?: { onSanctionBlocked?: () => void }
    ) => {
      const beneficiaryId = beneficiary?.beneficiaryId || beneficiary?.id;

      if (!beneficiaryId) {
        return false;
      }

      try {
        const detailsRes = await beneficiaryService.getBeneficiaryDetails(
          beneficiaryId,
          true
        );

        if (detailsRes?.withError) {
          const errorMessage = API.getErrorMessage(
            detailsRes.errorCode,
            detailsRes
          );
          dispatch(SetToast(errorMessage, 'danger'));
          return false;
        }

        const details = detailsRes?.body;

        if (details?.isSanction) {
          options?.onSanctionBlocked?.();
          return false;
        }

        context?.setValues?.({
          beneficiaryId,
          beneficiaryDetails: details,
          deliveryOption: details?.deliveryOption,
          receiverCountry: details?.countryCode
            ? { countryCode: details.countryCode }
            : undefined,
          receiverCurrency: details?.receiverCurrency
            ? { currencyIso3Code: details.receiverCurrency }
            : undefined,
        });
        return true;
      } catch (error: any) {
        const errorMessage = API.getErrorMessage(
          error?.errorCode || 'UNKNOWN_ERROR',
          error
        );
        dispatch(SetToast(errorMessage, 'danger'));
        return false;
      }
    },
    [context, dispatch]
  );

  const groupingFunction = useCallback(
    (data: IBeneficiaryListItem[]) => BeneficiaryUtils.groupByLetter(data),
    []
  );

  return {
    fetchData,
    selectBeneficiary,
    groupingFunction,
    walletName,
    isGlobalWalletFlow,
    goToScreen: context?.goToScreen,
    selectedMtoId: context?.states?.selectedMtoId,
    globalWallet,
    version,
  };
};
