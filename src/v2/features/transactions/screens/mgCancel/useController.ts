import {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {useRoute, useNavigation} from '@react-navigation/native';
import moment from 'moment';
import API from 'src/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserWallets} from 'urpay/redux/redux.selectors';

const useController = () => {
  const {t} = useTranslation();
  const route = useRoute() as any;
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const userWallets = useSelector(getUserWallets);

  const [loading, setLoading] = useState(false);

  const params = route.params || {};
  const isH2H = params.mto === Util.Constants.TRANSFER_OPTIONS.H2H;
  const isWesternUnion = params.mto === Util.Constants.TRANSFER_OPTIONS.WU;
  const isRia =
    params.transactionRequestType ===
    Util.Constants.TRANSACTION_REQUEST_TYPES.RIA_CASH;

  // Handle form submission
  const handleSubmit = useCallback(
    async (values: any) => {
      try {
        setLoading(true);

        let response;

        if (isWesternUnion) {
          response =
            await API.API_Calls.WesternUnion.cancelWesternUnionTransaction({
              transactionId: params.id,
              reason: values.reason,
              externalTransactionReferenceId:
                params.externalTransactionReferenceId,
            });
        } else if (isH2H) {
          response = await API.API_Calls.TahweelAlrajhi.cancelH2HTransfer({
            transactionTimestamp: moment(params.transactionTimestamp).format(
              moment.HTML5_FMT.DATETIME_LOCAL_MS + '+03:00'
            ),
            transactionId: params.id,
            customerCancellationCode: values.reason,
          });
        } else if (isRia) {
          const cancelReason = Util.Constants.MONEY_GRAM_CANCEL_REASON.find(
            (v) => v.value === values.reason
          );
          response = await API.API_Calls.Ria.riaCancelTransfer({
            externalTransactionReferenceId:
              params.externalTransactionReferenceId,
            transactionReferenceId: params.id,
            reversalReason: cancelReason?.label,
          });
        } else {
          response = await API.API_Calls.MoneyGram.canelMoneygram({
            walletNum: userWallets[0]?.id,
            txnRef: params.id,
            reason: values.reason,
          });
        }

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }

        dispatch(
          SetToast(
            t(
              isH2H
                ? 'IntTransfer.ancelReeSuc.SuccessMsg'
                : 'IntTransfer.CancelTran.SuccessMsg'
            ),
            'success'
          )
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
    [params, userWallets, isH2H, isWesternUnion, isRia, dispatch, t, navigation]
  );

  return {
    handleSubmit,
    loading,
    isH2H,
    isWesternUnion,
    isRia,
  };
};

export default useController;
