import {useRef, useCallback, useImperativeHandle, useMemo} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {getUserMobile, getUserWallets} from 'urpay/redux/redux.selectors';
import {SetTransaction} from 'urpay/redux/redux.actions/Transaction.action';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';
import {Util} from 'urpay/utils';

export interface TransactionDetails {
  id: string;
  amount?: number | string;
  merchantName?: string;
}

interface UseAddExpenseModalControllerProps {
  transactionDetails?: TransactionDetails;
  onSuccess?: () => void;
}

const useController = (
  props: UseAddExpenseModalControllerProps,
  ref: React.Ref<BottomSheetRef>
) => {
  const {transactionDetails, onSuccess} = props;
  const navigation = useNavigation<any>();
  const dispatch = useDispatch();
  const modalRef = useRef<BottomSheetRef>(null);

  const userMobile = useSelector(getUserMobile);
  const wallets = useSelector(getUserWallets);

  const open = useCallback(() => {
    modalRef.current?.open();
  }, []);

  const close = useCallback(() => {
    modalRef.current?.close();
  }, []);

  useImperativeHandle(ref, () => ({
    open,
    close,
    scrollTop: () => modalRef.current?.scrollTop(),
    scrollTo: (y: number) => modalRef.current?.scrollTo(y),
  }));

  const snapPoint = useMemo(() => {
    return Util.Functions.GetDeviceDimensions().height / 3;
  }, []);

  const parsedAmount = useMemo(() => {
    if (!transactionDetails?.amount) {
      return 0;
    }
    return typeof transactionDetails.amount === 'string'
      ? parseFloat(transactionDetails.amount)
      : transactionDetails.amount;
  }, [transactionDetails?.amount]);

  // Matches old AddExpense flow:
  // dispatch(SetTransaction) → close modal → navigate to CreateIconSelection
  const handleAddExpense = useCallback(() => {
    if (transactionDetails) {
      dispatch(SetTransaction(transactionDetails.id, parsedAmount));
    }

    close();

    navigation.navigate(PrivateRoutes.QATTA, {
      screen: 'CreateIconSelection',
      params: {
        qattaType: 'single',
        transactionId: transactionDetails?.id,
        amount: parsedAmount,
        merchantName: transactionDetails?.merchantName,
        expenseCreatedByWalletNumber: wallets[0]?.id,
        expensePaidByPartyMobile: userMobile,
      },
    });

    onSuccess?.();
  }, [
    transactionDetails,
    parsedAmount,
    dispatch,
    close,
    navigation,
    onSuccess,
    wallets,
    userMobile,
  ]);

  const handleCancel = useCallback(() => {
    close();
  }, [close]);

  return {
    modalRef,
    snapPoint,
    parsedAmount,
    transactionDetails,
    handleAddExpense,
    handleCancel,
  };
};

export default useController;
