import {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useRoute, useNavigation} from '@react-navigation/native';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';

const useController = () => {
  const {t} = useTranslation();
  const route = useRoute() as any;
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const params = route.params || {};

  // Handle form submission
  const handleSubmit = useCallback(
    async (values: any) => {
      try {
        setLoading(true);

        const response = await API.API_Calls.Transfast.cancelTransFastTransfer({
          externalTransactionReferenceId: params.transactionDetails?.consumerTransactionInfo?.externalTransactionId || params.transactionDetails?.externalTransactionId,
          reversalReason: values.reason,
          transactionReferenceId: params.transactionDetails?.transactionReferenceId,
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        dispatch(
          SetToast(t('IntTransfer.CancelTran.SuccessMsg'), 'success')
        );

        if (params.onSuccess) {
          params.onSuccess();
        }

        navigation.goBack();
      } catch (e: any) {
        console.error(e);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [params, dispatch, t, navigation]
  );

  return {
    handleSubmit,
    loading,
  };
};

export default useController;
