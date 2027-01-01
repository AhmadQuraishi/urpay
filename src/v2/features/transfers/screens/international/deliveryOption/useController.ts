// @ts-nocheck
import {useCallback, useState} from 'react';
import {transferService} from 'src/v2/features/transfers/business';
import type {IDeliveryOption} from 'src/v2/features/transfers/business/types';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import API from 'urpay/api';
import {
  ListViewRequest,
  ListViewResponse,
} from 'src/v2/components/organisms/screenListView';

export interface IUseDeliveryOptionControllerProps {
  selectedCountry?: {countryCode: string};
  selectedDeliveryOption?: string;
  onSelectDeliveryOption: (value: string) => void;
  loading?: boolean;
}

export const useController = ({
  selectedCountry,
  selectedDeliveryOption,
  onSelectDeliveryOption,
  loading: externalLoading = false,
}: IUseDeliveryOptionControllerProps) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  // Fetch data function for ScreenWithListView
  const fetchData = useCallback(
    async (
      request?: ListViewRequest
    ): Promise<ListViewResponse<IDeliveryOption>> => {
      if (!selectedCountry?.countryCode) {
        return {
          data: [],
        };
      }

      try {
        setLoading(true);
        const options = await transferService.getDeliveryOptions({
          receiverCountry: selectedCountry,
        });

        return {
          data: options,
        };
      } catch (error: any) {
        console.error('Error fetching delivery options:', error);
        const errorMessage = API.getErrorMessage(
          error?.errorCode || 'UNKNOWN_ERROR',
          error
        );
        dispatch(SetToast(errorMessage, 'danger'));
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [selectedCountry, dispatch]
  );

  return {
    isLoading: externalLoading || loading,
    fetchData,
  };
};
