import {useCallback, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {sortBy} from 'lodash';

import SadadUtils from 'src/v2/features/sadad/util';
import {
  SadadMOIBillerType,
  SadadMOIFeeResType,
  SadadMOIFieldType,
  SadadMOIServiceItemType,
} from 'src/v2/features/sadadMOI/api/moi.types';
import {useViolationsData} from 'src/v2/features/sadadMOI/hooks/useViolationsData';
import MOIUtils, {
  MOI_BILLERS,
  MOI_SERVICES,
} from 'src/v2/features/sadadMOI/util';
import {MOIFormValuesT, MOIModeT} from 'src/v2/features/sadadMOI/util/types';

import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {getUserPoiNumber, getUserWallets} from 'src/redux/redux.selectors';

export const useFetchViolations = (
  violatorId: string,
  mode: MOIModeT,
  search: string = '',
  withError = true
) => {
  const [feeDetails, setFeeDetails] = useState<
    SadadMOIFeeResType | undefined
  >();
  const [loading, setLoading] = useState(true);
  const [violatorIDFields, setViolatorIDFields] = useState<
    Array<SadadMOIFieldType>
  >([]);
  const [categories, setCategories] = useState<SadadMOIBillerType[]>([]);
  const [services, setServices] = useState<SadadMOIServiceItemType[]>([]);
  const [formValues, setFormValues] = useState<MOIFormValuesT | undefined>();

  const userPOINumber = useSelector(getUserPoiNumber);
  const userWallets = useSelector(getUserWallets);

  const navigation = useNavigation<any>();

  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      setFeeDetails(undefined);
      getViolationsByViolatorId();
    }, [violatorId])
  );

  const getViolationsByViolatorId = async (isRefresh: boolean = false) => {
    try {
      !isRefresh && setLoading(true);
      const [billersRes, servicesRes, fieldsRes] = await Promise.all([
        API.API_Calls.MOIv2.GetSadadMOIBillersList(),
        API.API_Calls.MOIv2.GetSadadMOIBillersController({
          billerId: MOI_BILLERS.TRAFFIC_VIOLATION,
        }),
        API.API_Calls.MOIv2.GetSadadMOIBillersControllerService({
          mode,
          serviceId: MOI_SERVICES.VIOLATOR_ID,
        }),
      ]);
      if (billersRes.withError) {
        throw billersRes;
      }
      if (servicesRes.withError) {
        throw servicesRes;
      }
      if (fieldsRes.withError) {
        throw fieldsRes;
      }
      // @ts-ignore
      const newFormValues: MOIFormValuesT = {
        '114': violatorId,
        category: billersRes.body?.billers?.find(
          (biller) => biller.billerId === MOI_BILLERS.TRAFFIC_VIOLATION
        )!,
        service: servicesRes.body?.services?.find(
          (service) => service.serviceId === MOI_SERVICES.VIOLATOR_ID
        )!,
      };
      setFormValues(newFormValues);
      let {fields: listOfFields = []} = fieldsRes.body?.services?.[0] || {};
      const sortedFields = sortBy(Object.values(listOfFields), [
        'fieldSequence',
      ]);
      setViolatorIDFields(sortedFields as SadadMOIFieldType[]);
      setServices(servicesRes?.body?.services || []);
      setCategories(billersRes.body?.billers || []);
      const dynamicFieldsParams = MOIUtils.GetDynamicFieldsParams({
        values: newFormValues,
        fields: sortedFields,
        mode,
      });
      const response = await API.API_Calls.MOIv2.GetSadadMOIFees(
        {
          IDType: SadadUtils.GetIDType(userPOINumber),
          IDNumber: userPOINumber,
          billerID: MOI_BILLERS.TRAFFIC_VIOLATION,
          serviceID: MOI_SERVICES.VIOLATOR_ID,
          walletNumber: userWallets[0]?.id,
          ...dynamicFieldsParams,
        },
        isRefresh
      );
      if (response.withError) {
        throw response;
      }
      setFeeDetails(response.body || {});
    } catch (e: any) {
      console.error({getCurrentUserViolationsError: e, message: e?.message});
      if (e.errorCode !== API.CONSTANTS.ERRORS.NO_VIOLATIONS) {
        if (withError) {
          dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
          navigation.goBack();
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const violations = useMemo(
    () => feeDetails?.paymentsList || [],
    [feeDetails]
  );

  const data = useViolationsData(violations, search);

  return {
    data,
    violations,
    feeDetails,
    categories,
    services,
    formValues,
    violatorIDFields,
    loading,
    fetchViolations: getViolationsByViolatorId,
  };
};
