import {useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';
import moment from 'moment';

import {
  MOINavigationProp,
  MOIStackParamList,
} from 'src/v2/features/sadadMOI/routes/types';
import MOIUtils, {
  MOI_BILLERS,
  MOI_MODES,
  MOI_SERVICES,
} from 'src/v2/features/sadadMOI/util';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import API from 'src/api';
import {usePreloadAd} from 'src/v2/features/advertisements/hooks/useAdController';
import {SetToast} from 'src/redux/redux.actions';
import {getUserPoiNumber, getUserWallets} from 'src/redux/redux.selectors';
import {Util} from 'src/util';

export const useMOIOtpController = () => {
  const [submitting, setSubmitting] = useState(false);

  usePreloadAd(PrivateRoutes.SADAD_MOI.SERVICES);

  const dispatch = useDispatch();
  const userWallets = useSelector(getUserWallets);
  const userPOINumber = useSelector(getUserPoiNumber);

  const navigation = useNavigation<MOINavigationProp>();
  const route = useRoute<RouteProp<MOIStackParamList, 'SadadMOIOtp'>>();

  const {mode, detailsData, formValues, fields, paymentsList} =
    route.params || {};
  const {TotalAmount: totalAmount} = detailsData || {};

  const dynamicFieldsParams = MOIUtils.GetDynamicFieldsParams({
    values: formValues,
    fields,
    mode,
  });

  const OTPParams = useMemo(() => {
    const params: Record<string, any> = {
      sourceWalletNumber: userWallets[0].id,
      DATE_TIME: moment(new Date())
        .locale('en')
        .format('YYYY-MM-DD hh:mm:ss')
        .toString(),
    };
    if (mode === MOI_MODES.PAYMENT) {
      params.AMOUNT = Util.Functions.MoneyFormat(
        Number(totalAmount)
      ).toString();
    }
    return params;
  }, [mode, totalAmount, userWallets]);

  const onExecute = async () => {
    let response;
    try {
      setSubmitting(true);
      if (mode === MOI_MODES.PAYMENT) {
        response = await API.API_Calls.MOIv2.ExecuteSadadMOIBillPayment({
          sadadPaymentId: detailsData.SADADPaymentID,
          walletNumber: userWallets[0].id,
          IDNumber: userPOINumber,
          IDType:
            Util.Functions.GetIDType(userPOINumber) ===
            Util.Constants.POI_TYPES.IQAMA
              ? '02'
              : '01',
          ...(formValues?.category.billerId === MOI_BILLERS.TRAFFIC_VIOLATION &&
          formValues?.service?.serviceId === MOI_SERVICES.VIOLATOR_ID
            ? {
                billerID: formValues?.category.billerId,
                serviceID: formValues?.service?.serviceId,
                violations: paymentsList,
                ...dynamicFieldsParams,
              }
            : {}),
        });
      } else {
        let refundRequestDetails = fields.map((field) => {
          return {
            fieldNameEn: field.fieldNameEn,
            fieldSequence: field.fieldSequence,
            fieldValue: MOIUtils.GetDynamicFieldValue({
              field,
              value: formValues?.[field.fieldId],
            }),
          };
        });

        response = await API.API_Calls.MOIv2.RefundSadadMOIBillPayment({
          POINumber: userPOINumber,
          POIType: Util.Functions.GetIDType(userPOINumber),
          billerId: formValues?.category.billerId,
          refundRequestDetails,
          serviceId: formValues?.service?.serviceId,
          walletNumber: userWallets[0].id,
        });
      }
      if (response.withError) {
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        navigation.goBack();
        return;
      }
      setSubmitting(false);
      navigation.navigate(PrivateRoutes.SADAD_MOI.SUCCESS, {
        amount: totalAmount,
        mode: mode,
        service: formValues?.service,
      });
    } catch (e: any) {
      setSubmitting(false);
      console.error({onExecuteError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      navigation.goBack();
      return;
    }
  };

  return {
    submitting,
    onExecute,
    OTPParams,
  };
};
