import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard } from 'react-native';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import { RouteProp, useRoute } from '@react-navigation/native';
import { FormikProps } from 'formik';

import { IChoiceChipProps } from 'src/v2/components/organisms/choiceBar';
import { ConfirmSheetRef } from 'src/v2/components/templates/sheets/confirmSheet';
import { SadadBillerDetailsType } from 'src/v2/features/sadad/api/types';
import {
  SadadBillsStackParamList,
  SadadNavigationProp,
} from 'src/v2/features/sadad/routes/types';
import { IFormValues } from 'src/v2/features/sadad/screens/addBill/form/types';
import SadadUtils from 'src/v2/features/sadad/util';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';

import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';
import languageUtil from 'src/util/languageUtil';

export const useSadadFormController = () => {
  const [loading, setLoading] = useState(false);
  const [initialIndex, setInitialIndex] = useState(0);

  const [billerDetails, setBillerDetails] = useState<SadadBillerDetailsType[]>(
    []
  );

  const modalRef = useRef<ConfirmSheetRef>(null);
  const formikRef = useRef<FormikProps<any>>(null);

  const dispatch = useDispatch();
  const navigation = useNavigation<SadadNavigationProp>();
  const route =
    useRoute<RouteProp<SadadBillsStackParamList, 'SadadAddBillForm'>>();

  const { billerId, isScheduleFlow, bill } = route.params || {};

  const getBillerDetails = useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.API_Calls.SADADv2.GetSadadBillerDetails(
        billerId
      );
      if (response.withError) {
        throw response;
      }
      setBillerDetails(response?.body?.BillerDetails || []);
    } catch (e: any) {
      console.error({ GetBillerDetailsError: e, message: e?.message });
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  }, [billerId, dispatch]);

  useEffect(() => {
    getBillerDetails();
  }, [getBillerDetails]);

  const typeOfPayments = useMemo(() => {
    return (billerDetails || []).map((item) => {
      return {
        label: languageUtil.GetVariableTranslation({
          en: item.typeOfPaymentDescEn,
          ar: item.typeOfPaymentDescAr,
        }),
        payload: item,
      };
    }) as IChoiceChipProps<SadadBillerDetailsType>[];
  }, [billerDetails]);

  const initialIndexIsSet = useRef(false);

  const initialValues: any = useMemo(() => {
    const initials: any = {
      provider: billerId,
      serviceType: 'All',
      alias: '',
      number: '',
      billType: typeOfPayments[0]?.payload,
      isSaveFlag: false,
    };
    initials.isScheduleFlow = isScheduleFlow;
    initials.isSaveFlag = !!isScheduleFlow;
    if (bill?.typeOfPayment) {
      const billTypeIndex = typeOfPayments?.findIndex(
        (item) => item.payload.typeOfPayment === bill.typeOfPayment
      );
      if (billTypeIndex !== -1) {
        const billType = typeOfPayments[billTypeIndex];
        if (initialIndexIsSet.current) {
          setInitialIndex(billTypeIndex);
          initialIndexIsSet.current = true;
        }

        initials.billType = billType?.payload || '';
        initials.number =
          billType?.payload.billNumberFlag === 'Y'
            ? bill.billNumber
            : bill.billingAccount;
      }
    }
    return initials;
  }, [bill, billerId, isScheduleFlow, typeOfPayments]);

  const onSubmit = async (values: IFormValues) => {
    try {
      Keyboard.dismiss();
      setLoading(true);
      let bill: any = {};
      const provider = SadadUtils.FindProvider(values.provider);
      if (values.billType?.billNumberFlag === 'Y') {
        bill.billNumber = SadadUtils.GetBillNumber({
          billNumber: values.number,
          billerId: values.provider,
        });
      } else {
        bill.billingAccount = values.number;
      }
      const response = await SadadUtils.GetBillDetails({
        ...bill,
        billNumber: bill.billNumber,
        billingAccount: bill.billingAccount,
        serviceType: values.serviceType,
        billerId: values.provider,
        typeOfPayment: values.billType?.typeOfPayment,
      });
      bill = {
        ...values.billType,
        ...response,
        alias: values.alias,
      };
      if (values.isSaveFlag) {
        navigation.navigate(PrivateRoutes.SADAD.ADD_BILL.CONFIRMATION, {
          bill,
          provider: provider!,
        });
      } else {
        const action = SadadUtils.PayBillAction(bill, provider!);
        if (action) {
          action();
        } else {
          modalRef.current?.open();
        }
      }
    } catch (e: any) {
      console.error({ onSubmitError: e, message: e?.message });
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setLoading(false);
    }
  };

  const onCancel = useCallback(() => {
    modalRef.current?.close();
  }, []);

  const onSaveBill = useCallback(() => {
    modalRef.current?.close();
    formikRef.current?.setFieldValue('isSaveFlag', true);
  }, []);

  return {
    initialIndex,
    initialValues,
    loading,
    isScheduleFlow,
    typeOfPayments,
    modalRef,
    formikRef,
    onSaveBill,
    onCancel,
    onSubmit,
  };
};
