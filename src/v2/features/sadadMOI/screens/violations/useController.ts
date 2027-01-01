import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';
import {sortBy} from 'lodash';

import {CardDetailsRef} from 'src/v2/components/organisms/cardDetails';
import {useFetchViolations} from 'src/v2/features/sadadMOI/hooks/useFetchViolations';
import {
  MOINavigationProp,
  MOIStackParamList,
} from 'src/v2/features/sadadMOI/routes/types';
import MOIUtils, {MOI_MODES, MOI_SERVICES} from 'src/v2/features/sadadMOI/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';

export const useMOIViolationsController = () => {
  const [selected, setSelected] = useState<Array<string>>([]);
  const [submitting, setSubmitting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const detailsRef = useRef<CardDetailsRef>(null);

  const dispatch = useDispatch();

  const route = useRoute<RouteProp<MOIStackParamList, 'SadadMOIViolations'>>();
  const navigation = useNavigation<MOINavigationProp>();

  const {
    mode = MOI_MODES.PAYMENT,
    violatorId,
    violationNumber,
  } = route.params || {};

  const {
    data,
    services,
    formValues,
    feeDetails,
    violatorIDFields,
    loading,
    violations,
  } = useFetchViolations(violatorId, mode);

  useEffect(() => {
    if (violationNumber) {
      detailsRef.current?.setSelected([violationNumber]);
    } else {
      detailsRef.current?.toggleSelectAll();
    }
  }, [violatorId, violationNumber]);

  const isAllSelected = data?.length === selected.length;

  const amount = useMemo(() => {
    return isAllSelected
      ? feeDetails?.TotalAmount
      : data
          .filter((violation) => selected.includes(violation.id))
          .reduce((acu, violation) => acu + parseFloat(violation.amount), 0);
  }, [data, feeDetails?.TotalAmount, isAllSelected, selected]);

  const onSetSelected = useCallback((state) => {
    setSelected(state);
  }, []);

  const onConfirm = async () => {
    const list = violations.filter((violation) =>
      selected.includes(violation.violationNumber)
    );
    if (selected.length > 1) {
      // @ts-ignore
      navigation.navigate(PrivateRoutes.SADAD_MOI.CONFIRMATION, {
        mode,
        fields: violatorIDFields,
        formValues,
        feeDetails: {...feeDetails!, TotalAmount: amount},
        paymentsList: list,
      });
    } else {
      try {
        setSubmitting(true);
        const violationIDService = services.find(
          (service) => service.serviceId === MOI_SERVICES.VIOLATION_ID
        );
        const fieldsResponse =
          await API.API_Calls.MOIv2.GetSadadMOIBillersControllerService({
            mode,
            serviceId: MOI_SERVICES.VIOLATION_ID,
          });
        if (fieldsResponse.withError) {
          throw fieldsResponse;
        }
        let {fields: listOfFields = []} =
          fieldsResponse.body?.services?.[0] || {};
        const newFormValues: any = {
          ...formValues,
          '115': selected[0],
          '116': formValues!['114'],
          service: violationIDService,
        };
        await MOIUtils.GetMOIFee({
          mode,
          formValues: newFormValues,
          fields: sortBy(Object.values(listOfFields), ['fieldSequence']),
          shouldHandleList: false,
          screenParams: {isViolationSpecialFlow: true},
        });
      } catch (e: any) {
        console.error({onConfirmError: e, message: e?.message});
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      } finally {
        setSubmitting(false);
      }
    }
  };

  return {
    data,
    amount,
    selected,
    loading,
    refreshing,
    detailsRef,
    submitting,
    onSetSelected,
    onConfirm,
  };
};
