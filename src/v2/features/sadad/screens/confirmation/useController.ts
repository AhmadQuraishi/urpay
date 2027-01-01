import {useEffect, useMemo, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {RouteProp, useNavigation} from '@react-navigation/core';
import {useRoute} from '@react-navigation/native';

import {useSadadBillsData} from 'src/v2/features/sadad/hooks/useSadadBillsData';
import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {getUserPoiNumber, getUserWallets} from 'src/redux/redux.selectors';
import {Util} from 'src/util';

import SadadUtils from '../../util';
import type {MappedBillType} from '../../util/types';
import {BottomSheetRef} from 'src/v2/components/organisms/bottomSheet';

export const useSadadConfirmation = () => {
  const [loading, setLoading] = useState(true);
  const [mappedBills, setMappedBills] = useState<Array<MappedBillType>>([]);
  const [totalAmount, setTotalAmount] = useState({value: 0, currency: ''});
  const [isInsufficientBalance, setIsInsufficientBalance] = useState(false);

  const paymentToken = useRef('');

  const dispatch = useDispatch();
  const modalRef = useRef<BottomSheetRef>(null);

  const userWallets = useSelector(getUserWallets);
  const userPOINumber = useSelector(getUserPoiNumber);

  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadPayBillConfirmation'>>();

  const {bills} = route.params;
  const {provider, ...bill} = bills?.[0] || {};

  const subtotal = useMemo(() => {
    return mappedBills.reduce(
      (sum, item) => sum + (item.billAmount?.value || 0),
      0
    );
  }, [mappedBills]);

  const data = useSadadBillsData(mappedBills);

  useEffect(() => {
    onValidateBulkPayments(false);
  }, []);

  const navigateToOTP = () => {
    navigation.navigate(PrivateRoutes.SADAD.OTP, {
      totalAmount: totalAmount.value,
      bills,
      xPaymentSignature: paymentToken.current,
    });
  };

  const handleResponse = (response: any) => {
    if (response?.body?.payments) {
      const mapped = bills.map((bill) => {
        const found = (response.body.payments || []).find(
          (payment) => payment.billingAccount === bill.billingAccount
        );
        if (found) {
          return {
            ...bill,
            ...found,
            priceWithVat:
              found.billAmountWithVat?.value ||
              found.billAmount?.value ||
              bill.billEntered,
          };
        }
        return bill;
      });
      setMappedBills(mapped);
      setTotalAmount(response.body.totalPaymentAmount);
    }
  };

  const onValidateBulkPayments = async (isConfirming: boolean) => {
    try {
      setIsInsufficientBalance(false);
      setLoading(true);
      const response = await API.API_Calls.SADADv2.ValidSadadBulkPayment({
        walletNumber: userWallets[0].id,
        payments: SadadUtils.GetValidatePaymentsReq(bills),
        poiNumber: userPOINumber,
        poiType: Util.Functions.GetIDType(userPOINumber),
      });
      if (response.withError) {
        throw response;
      }
      paymentToken.current = response.http_header?.xPaymentSignature!;
      handleResponse(response);
      if (isConfirming) {
        await new Promise((resolve) => setTimeout(resolve, 200));
        navigateToOTP();
      }
    } catch (e: any) {
      console.error('ValidSadadBulkPayment', e);
      if (e?.errorCode === API.CONSTANTS.ERRORS.INSUFFICIENT_BALANCE) {
        handleResponse(e);
        setIsInsufficientBalance(true);
        isConfirming && modalRef.current?.open();
      } else {
        navigation.goBack();
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } finally {
      setLoading(false);
    }
  };

  const onConfirm = async () => {
    if (isInsufficientBalance) {
      onValidateBulkPayments(true);
    } else {
      navigateToOTP();
    }
  };

  return {
    modalRef,
    data,
    subtotal,
    total: totalAmount?.value,
    loading,
    provider,
    bill,
    onConfirm,
  };
};
