import {useCallback, useMemo, useState} from 'react';
import {useRoute, useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {ITfResolveStates} from './types';

const useController = () => {
  const route = useRoute() as any;
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const userWallets = useSelector(getUserWallets);

  const [loading, setLoading] = useState(false);

  const transactionDetails = route.params?.transactionDetails;

  // Handle transaction resolution
  const resolveTransaction = useCallback(
    async (receiverData: any) => {
      try {
        setLoading(true);

        const request = {
          receiver: receiverData,
          transactionReferenceNumber: transactionDetails?.transactionReferenceId,
          externalTransactionId: transactionDetails?.externalTransactionId,
          walletNumber: userWallets[0]?.id,
        };

        const response = await API.API_Calls.Transfast.resolveTransfast(request);

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        dispatch(SetToast(t('IntTransfer.CompleteInfo.SuccessMsg'), 'success'));
        if (route.params?.onSuccess) {
          await route.params?.onSuccess();
        }

        navigation.goBack();
      } catch (e: any) {
        console.error(e);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [transactionDetails, userWallets, dispatch, t, route.params, navigation]
  );

  const handleClose = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const resolveStates: ITfResolveStates = useMemo(
    () => ({
      transactionDetails,
      resolveTransaction,
      close: handleClose,
    }),
    [transactionDetails, resolveTransaction, handleClose]
  );

  return {
    resolveStates,
  };
};

export default useController;

