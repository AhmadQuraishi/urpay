/**
 * Hook for fetching beneficiary details
 */

import {useCallback, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {beneficiaryService} from 'src/v2/features/transfers/business';
import {IInternationalTransferStates} from '../types';
import {handleApiError} from '../utils/errorHandler';

export interface IUseBeneficiaryDetailsProps {
  setValues: (values: Partial<IInternationalTransferStates>) => void;
  refreshBeneficiaries?: () => void;
}

export const useBeneficiaryDetails = ({
  setValues,
  refreshBeneficiaries,
}: IUseBeneficiaryDetailsProps) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);

  const getBeneficiaryDetails = useCallback(
    async (id: string) => {
      try {
        setLoading(true);
        const details = await beneficiaryService.getBeneficiaryDetails(id);
        setValues({
          beneficiaryDetails: details?.body,
          deliveryOption: details?.body?.deliveryOption,
          beneficiaryId: id,
          // Always set receiverCountry, receiverCurrency
          // In transfer mode, these are derived from beneficiaryDetails
          receiverCountry: details?.body?.countryCode
            ? {
                countryCode: details.body.countryCode,
              }
            : undefined,
          receiverCurrency: details?.body?.receiverCurrency
            ? {
                currencyIso3Code: details?.body?.receiverCurrency,
              }
            : undefined,
        });
        refreshBeneficiaries?.();
        setLoading(false);
        return true;
      } catch (e: unknown) {
        const error = e as {errorCode?: string; message?: string};
        handleApiError(dispatch, e);
        setLoading(false);
        if (error?.errorCode) {
          navigation.goBack();
        }
        return false;
      }
    },
    [setValues, dispatch, navigation]
  );

  return {getBeneficiaryDetails, loading};
};
