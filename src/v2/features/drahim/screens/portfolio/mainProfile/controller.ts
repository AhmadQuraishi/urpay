import { useCallback, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'src/api';
import type { ListViewRequest, ListViewResponse } from '../../../../../components/organisms/screenListView';
import type { AccountResource } from '../../../api/drahim.types';

const useMainProfileController = () => {
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const [hasError, setHasError] = useState(false);
  const [retryVersion, setRetryVersion] = useState(0);

  const onBack = useCallback(() => {
    navigation.getParent()?.goBack();
  }, [navigation]);

  const fetchAccounts = useCallback(
    async (_request: ListViewRequest): Promise<ListViewResponse<AccountResource>> => {
      try {
        const response = await API.API_Calls.Drahim.listAccounts();
        if (response.withError) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setHasError(true);
          return { data: [], pagination: null };
        }
        setHasError(false);
        return { data: response.body?.result_list ?? [], pagination: null };
      } catch (e: any) {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
        setHasError(true);
        return { data: [], pagination: null };
      }
    },
    [dispatch]
  );

  const onRetry = useCallback(() => setRetryVersion((v) => v + 1), []);

  return { fetchAccounts, hasError, retryVersion, onRetry, onBack };
};

export default useMainProfileController;
